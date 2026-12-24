import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { services } from '../data/services.js';

export default function Services() {
  return (
    <>
      <Seo
        title="Services | Circuit Design, PCB & LED Electronics | R2R Global"
        description="Explore R2R Global’s circuit, PCB, LED, programming and embedded development services, including custom electronics projects in Ghaziabad."
      />
      <PageHeader
        eyebrow="Services"
        title="Electronic circuit design and PCB development services"
        text="Design, layout, programming, prototyping and testing services for electronic circuits and embedded projects."
      />
      <section aria-label="All services" className="section-y">
        <div className="container-r2r grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} item={s} index={i} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
