import Image from "next/image";
import type { enrichedServicePaths } from "@/lib/landing-context";
import OfferingPreview from "./offering-preview";

export type CreativeLanding = "web" | "software" | "apps" | "marketing";

export const creativeLandings: Record<typeof enrichedServicePaths[number], CreativeLanding> = {
  "/diseno-web-mallorca": "web",
  "/software-a-medida-mallorca": "software",
  "/desarrollo-apps-mallorca": "apps",
  "/marketing-digital-mallorca": "marketing",
};

export default function LandingVisual({ kind }: { kind: CreativeLanding }) {
  if (kind === "software") {
    return <div className="landing-visual landing-visual-software"><OfferingPreview offering="digital-business" /></div>;
  }
  if (kind === "marketing") {
    return (
      <div className="landing-visual landing-visual-marketing" aria-hidden="true">
        <span>01 / Dirección creativa</span>
        <strong><span>IDEA.</span><span>FORMATO.</span><span>DIFUSIÓN.</span></strong>
        <span>Contenidos · Redes · Campañas</span>
      </div>
    );
  }
  if (kind === "apps") {
    return (
      <figure className="landing-visual landing-visual-apps">
        <div className="landing-device">
          <div className="landing-device-screen">
            <Image src="/soro.png" alt="Captura del sitio de clases y reservas de un centro deportivo" width={1122} height={1402} sizes="260px" />
            <ol>
              <li><span>01</span> Consulta horarios</li>
              <li><span>02</span> Elige clase</li>
              <li><span>03</span> Reserva</li>
            </ol>
          </div>
        </div>
        <figcaption>Clases y reservas · Recorrido de ejemplo</figcaption>
      </figure>
    );
  }
  return (
    <figure className="landing-visual landing-visual-web">
      <Image src="/germans.jpg" alt="Portada de Construccions Germans Moya en un monitor y un portátil" width={1600} height={1201} sizes="(max-width: 767px) 94vw, 1200px" />
      <figcaption>Portfolio · Construccions Germans Moya</figcaption>
    </figure>
  );
}
