import "./offering-preview.css";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, LayoutGrid, ListChecks, ShoppingBag } from "lucide-react";
import type { Offering } from "@/lib/commercial";

export default function OfferingPreview({ offering }: { offering: Offering }) {
  if (offering === "digital-presence") {
    return (
      <div className="offer-visual offer-visual-presence" aria-hidden="true">
        <div className="offer-browser">
          <div className="offer-browser-bar"><span>SC WebStudio</span><ArrowUpRight size={16} /></div>
          <div className="offer-browser-page">
            <span>Diseño web</span>
            <strong>Tu marca,<br />en pantalla.</strong>
            <div className="offer-monogram">SC.</div>
          </div>
        </div>
      </div>
    );
  }

  if (offering === "digital-growth") {
    return (
      <div className="offer-visual offer-visual-growth">
        <div className="offer-interface">
          <details name="growth-preview" open>
            <summary><CalendarDays aria-hidden="true" size={18} /> Reservas</summary>
            <p>Consulta horarios disponibles en la agenda de ejemplo.</p>
            <Link className="text-link" prefetch={false} href="/soluciones/bienestar#demostracion">Probar la agenda <span aria-hidden="true">↗</span></Link>
          </details>
          <details name="growth-preview">
            <summary><ListChecks aria-hidden="true" size={18} /> Carta digital</summary>
            <p>Explora categorías, idiomas y alérgenos en la carta de ejemplo.</p>
            <Link className="text-link" prefetch={false} href="/soluciones/restaurantes#demostracion">Explorar la carta <span aria-hidden="true">↗</span></Link>
          </details>
          <details name="growth-preview">
            <summary><ShoppingBag aria-hidden="true" size={18} /> Tienda online</summary>
            <p>Catálogo, compra y gestión de pedidos desde tu propio canal.</p>
            <Link className="text-link" prefetch={false} href="/tiendas-online-mallorca">Ver tiendas online <span aria-hidden="true">↗</span></Link>
          </details>
        </div>
      </div>
    );
  }

  return (
    <div className="offer-visual offer-visual-business">
      <div className="offer-interface offer-console">
        <div className="offer-console-header"><LayoutGrid aria-hidden="true" size={16} /> Ejemplo de panel de gestión</div>
        <details name="business-preview" open>
          <summary>Operaciones</summary>
          <dl className="offer-console-list">
            <div><dt>Revisar inventario</dt><dd>En curso</dd></div>
            <div><dt>Enviar presupuesto</dt><dd>Pendiente</dd></div>
          </dl>
        </details>
        <details name="business-preview">
          <summary>Automatizaciones</summary>
          <p>Programa recordatorios y avisos cuando cambie el estado de una tarea.</p>
        </details>
        <details name="business-preview">
          <summary>Accesos e informes</summary>
          <p>Define permisos por rol y consulta la actividad de cada área.</p>
        </details>
      </div>
    </div>
  );
}
