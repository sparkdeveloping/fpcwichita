import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata('Español', 'Información en español para visitar FPC Wichita.', '/es');

export default function SpanishPage() {
  return (
    <div lang="es">
      <PageHero eyebrow="FPC Wichita · Español" title="Hay lugar para ti." text="FPC actualmente indica que hay traducción al español durante los servicios principales." />
      <section className="spanish-v2"><div className="page-wrap"><div className="spanish-times-v2"><article data-reveal><span>Domingo</span><strong>10:00 AM</strong><p>Servicio de la mañana</p></article><article data-reveal><span>Domingo</span><strong>6:00 PM</strong><p>Servicio de la tarde</p></article><article data-reveal><span>Miércoles</span><strong>7:00 PM</strong><p>Servicio entre semana</p></article></div><div className="spanish-info-v2" data-reveal><p className="eyebrow">Dirección</p><h2>1755 E MacArthur Rd<br />Wichita, KS 67216</h2><p>Traducción al español disponible durante los servicios según la información actual de FPC.</p><div className="inline-actions"><a className="button button-dark" href={site.directionsUrl}>Cómo llegar ↗</a><Link href="/prayer">Pedir oración ↗</Link><a href={`tel:${site.phone}`}>{site.phone}</a></div></div></div></section>
    </div>
  );
}
