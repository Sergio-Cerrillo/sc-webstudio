import { randomBytes } from "node:crypto";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [toolDirectory, outputFile] = process.argv.slice(2);
if (!toolDirectory || !outputFile) throw new Error("Usage: node scripts/technical-audit.mjs <tools-directory> <output.json>");
const require = createRequire(resolve(toolDirectory, "package.json"));
const { chromium } = require("playwright");
const axePath = require.resolve("axe-core/axe.min.js");
const origin = "http://localhost:3341";
const secret = randomBytes(24).toString("hex");
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H","127.0.0.1","-p","3341"], {
  env: {...process.env, PROPOSALS_ACCESS_KEY: secret, BUSINESS_SUITE_SUPABASE_PUBLISHABLE_KEY:""}, stdio:"ignore",
});
let browser;
try {
  let sitemap;
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      const response = await fetch(origin + "/sitemap.xml");
      if (response.ok) {
        sitemap = await response.text();
        break;
      }
    } catch { /* Wait for the loopback server. */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  if (!sitemap) throw new Error("Server failed to start");
  const routes = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(([, url]) => new URL(url).pathname);
  const privatePaths = [
    "/propuestas", "/propuestas/business-suite", "/propuestas/padel-la-porciuncula",
    "/propuestas/renfe", "/propuestas/ryanair", "/propuestas/mercadona",
  ];
  const keyResponse = await fetch(origin + "/propuestas/session", {
    method: "POST",
    redirect: "manual",
    headers: { Origin: origin },
    body: new URLSearchParams({ key: secret }),
  });
  const raw = keyResponse.headers.get("set-cookie")?.split(";")[0];
  if (!raw) throw new Error("Temporary proposals login failed");
  const cookie = {
    name: raw.split("=")[0], value: raw.slice(raw.indexOf("=") + 1),
    domain: "localhost", path: "/propuestas", secure: true, httpOnly: true, sameSite: "Strict",
  };
  browser = await chromium.launch({ channel: "chrome", args: ["--remote-debugging-port=3342"] });
  const only = process.env.SC_AUDIT_ROUTE;
  const cases = [...routes, "/propuestas/acceso", ...privatePaths].filter((route) => !only || route === only);
  const result={browser:browser.version(),routes:[],lh:[]};
  for(const [device,width,height] of [["mobile",390,844],["desktop",1440,900]]){
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
    const page=await context.newPage();
    await page.addInitScript(()=>{
      window.audit={lcp:null, cls:0, long:0};
      new PerformanceObserver(l=>{for(const e of l.getEntries())window.audit.lcp=e.startTime;}).observe({type:"largest-contentful-paint",buffered:true});
      new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.audit.cls+=e.value;}).observe({type:"layout-shift",buffered:true});
      new PerformanceObserver(l=>{for(const e of l.getEntries())window.audit.long+=Math.max(0,e.duration-50);}).observe({type:"longtask",buffered:true});
    });
    const cdp=await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled",{cacheDisabled:true});
    const requests=new Map();
    cdp.on("Network.responseReceived",e=>requests.set(e.requestId,{type:e.type,mime:e.response.mimeType,url:e.response.url,status:e.response.status,bytes:0}));
    cdp.on("Network.loadingFinished",e=>{const r=requests.get(e.requestId);if(r)r.bytes=e.encodedDataLength;});
    for (const route of cases) {
      if (route === "/propuestas/acceso") await context.clearCookies();
      else await context.addCookies([cookie]);
      requests.clear();
      const response=await page.goto(origin+route,{waitUntil:"load",timeout:20000});
      await page.waitForTimeout(500);
      const measured=await page.evaluate(()=>{
        const metrics=window.audit;
        return {...metrics,fcp:performance.getEntriesByName("first-contentful-paint")[0]?.startTime??null, overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth)};
      });
      const entries=[...requests.values()];
      const bytes=fn=>entries.filter(fn).reduce((sum,r)=>sum+r.bytes,0);
      const network={requests:entries.length,total:bytes(()=>true),js:bytes(r=>r.type==="Script"),images:bytes(r=>r.type==="Image"),media:bytes(r=>r.type==="Media"||r.mime.startsWith("video/")),font:bytes(r=>r.type==="Font")};
      await page.addScriptTag({path:axePath});
      const axe=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]}})).violations.map(v=>[v.id,v.nodes.flatMap(x=>x.target).slice(0,8)]));
      result.routes.push({route,device,status:response.status(),...measured,...network,axe});
    }
    await context.close();
  }
  await writeFile(outputFile,JSON.stringify(result,null,2));
  if(process.env.SC_LH==="1"){
    const { default:lighthouse }=await import(pathToFileURL(require.resolve("lighthouse")).href);
    for(const device of ["mobile","desktop"]){
      for(const path of ["/","/diseno-web-mallorca"]){
        try {
          const options={port:3342,logLevel:"error",onlyCategories:["performance","accessibility","best-practices","seo"],maxWaitForLoad:20000};
          const config=device==="desktop"?{extends:"lighthouse:default",settings:{formFactor:"desktop",screenEmulation:{mobile:false,width:1440,height:900,deviceScaleFactor:1,disabled:false},throttlingMethod:"simulate",throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1}}}:undefined;
          const {lhr}=await lighthouse(origin+path,options,config);
          const audit=id=>lhr.audits[id]?.numericValue??null;
          result.lh.push({path,device,scores:Object.fromEntries(Object.entries(lhr.categories).map(([id,c])=>[id,c.score===null?null:Math.round(c.score*100)])),fcp:audit("first-contentful-paint"),lcp:audit("largest-contentful-paint"),cls:audit("cumulative-layout-shift"),tbt:audit("total-blocking-time"), failingAudits:Object.values(lhr.audits).filter(audit=>audit.score===0 && audit.scoreDisplayMode==="binary").map(audit=>audit.id)});
        } catch(error){result.lh.push({path,device,error:error.message});}
        await writeFile(outputFile,JSON.stringify(result,null,2));
      }
    }
  }
  console.log(`PASS: ${result.routes.length} route/profile observations and ${result.lh.length} Lighthouse runs`);
} finally {await browser?.close();server.kill();}
