import { AnalyticsConsent } from "@/components/analytics-consent";
import { analyticsConfig, analyticsPages } from "@/lib/analytics/config";
import type React from "react";
import "./globals.css";
import "./studio-scroll.css";
import "@/components/editorial-links.css";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { site } from "@/lib/studio";
import { pageMetadata } from "@/lib/seo";
import { ThemeProvider } from "@/components/theme-provider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata(
    "SC WebStudio | Diseño web en Mallorca",
    "SC WebStudio es un estudio de diseño web en Palma de Mallorca. Creamos páginas web, tiendas online y aplicaciones a medida para empresas y autónomos.",
    "/",
  ),
  icons: { icon: { url: "/favicon.png", type: "image/png", sizes: "96x96" } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const analytics = analyticsConfig();
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.className} bg-white text-black dark:bg-black dark:text-white transition-colors duration-500`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {analytics ? <AnalyticsConsent config={analytics} pages={analyticsPages()}>{children}</AnalyticsConsent> : children}
        </ThemeProvider>
      </body>
    </html>
  );
}
