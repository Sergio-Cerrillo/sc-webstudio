import { notFound } from "next/navigation";
import { CommercialLanding } from "@/components/commercial-landing";
import { findLanding, landingPaths } from "@/lib/landings";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ sector: string }> };
export function generateStaticParams() {
  return landingPaths.filter((path) => path.startsWith("/soluciones/")).map((path) => ({ sector: path.split("/")[2] }));
}
export async function generateMetadata({ params }: Props) {
  const landing = findLanding(`/soluciones/${(await params).sector}`);
  if (!landing) notFound();
  return pageMetadata(...landing.metadata, landing.path);
}
export default async function SectorPage({ params }: Props) {
  const landing = findLanding(`/soluciones/${(await params).sector}`);
  if (!landing) notFound();
  return <CommercialLanding landing={landing} />;
}
