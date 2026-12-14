import { businessTraffic } from "@/lib/business-suite/traffic";

const number = new Intl.NumberFormat("es-ES");
const labels = ["Usuarios activos", "Sesiones", "Páginas vistas"];

export async function TrafficReport() {
  const traffic = await businessTraffic();
  if (traffic.status === "configuration") {
    return <p>Conecta Google Analytics 4 para ver el tráfico de la web.</p>;
  }
  if (traffic.status === "unavailable") {
    return <p role="status">No se pudo consultar Google Analytics 4. Comprueba el acceso de la cuenta de servicio a la propiedad o vuelve a intentarlo más tarde.</p>;
  }

  const { totals, pages } = traffic.report;
  return <>
    <dl className="suite-fields suite-traffic-metrics">
      {labels.map((label, index) => <div key={label}>
        <dt>{label}</dt>
        <dd>{number.format(totals[index])}</dd>
      </div>)}
    </dl>
    <h3>Páginas más vistas</h3>
    {pages.length ? (
      <ol className="suite-list">
        {pages.map(({ path, views }) => <li key={path}>
          <span>{path}</span>
          <span>{number.format(views)} {views === 1 ? "vista" : "vistas"}</span>
        </li>)}
      </ol>
    ) : <p>Aún no hay páginas vistas registradas en este periodo.</p>}
  </>;
}
