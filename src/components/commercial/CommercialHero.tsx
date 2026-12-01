import { ArrowDown, ArrowUpRight, CheckCircle2, Clock3, MessageCircle, ShieldCheck } from "lucide-react";
import { firstContactUrl } from "@/lib/whatsapp";
import HeroShowcase from "./HeroShowcase";

const trustPoints = [
  { Icon: ShieldCheck, text: "+6 años con comercios y PyMEs" },
  { Icon: Clock3, text: "Respuesta directa en el día" },
  { Icon: CheckCircle2, text: "Presupuesto claro por etapas" },
];

export default function CommercialHero() {
  return (
    <section className="commercial-shell studio-hero" aria-labelledby="home-title">
      <div className="studio-hero-copy">
        <p className="studio-kicker">Desarrollo digital a medida</p>
        <h1 id="home-title">Creamos lo que imaginás.<br /><em>Optimizamos lo que ya&nbsp;tenés.</em></h1>
        <p>
          Transformamos ideas en proyectos digitales y ayudamos a negocios a vender mejor y perder menos tiempo.
          Desarrollamos webs, aplicaciones, sistemas de gestión y agentes de IA adaptados a tu operación.
        </p>
        <div className="commercial-actions">
          <a className="commercial-button" href={firstContactUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Escribime por WhatsApp
          </a>
          <a className="commercial-button commercial-button--outline" href="#diagnostico">
            Diagnóstico en 30 seg <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="commercial-button commercial-button--plain studio-hero-explore" href="#soluciones">
            Ver demos <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className="hero-trust-strip" role="list" aria-label="Garantías de trabajo">
          {trustPoints.map(({ Icon, text }) => (
            <li key={text}>
              <Icon size={15} aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <HeroShowcase />
    </section>
  );
}
