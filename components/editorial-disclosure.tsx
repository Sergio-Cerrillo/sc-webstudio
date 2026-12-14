import { ArrowUpRight } from "lucide-react";
import "./editorial-disclosure.css";

export default function EditorialDisclosure({ group, number, title, children, open }: {
  group: string;
  number?: string;
  title: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details className="editorial-disclosure" name={group} open={open}>
      <summary className="editorial-link">
        {number && <span className="editorial-step-number" aria-hidden="true">{number}</span>}
        <strong>{title}</strong>
        <ArrowUpRight aria-hidden="true" />
      </summary>
      <div className="editorial-answer">{children}</div>
    </details>
  );
}
