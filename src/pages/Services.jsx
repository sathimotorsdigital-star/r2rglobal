import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { services } from '../data/services.js';
import { serviceSeo } from '../data/serviceSeo.js';

// The approved commercial targets appear before specialist circuit applications.
const prioritySlugs = ['pcb-design', 'custom-circuit-development', 'microcontroller-programming', 'ic-programming', 'circuit-design', 'led-pcb', 'embedded-systems-development'];
const orderedServices = [
  ...prioritySlugs.map((slug) => services.find((service) => service.slug === slug)),
  ...services.filter((service) => !prioritySlugs.includes(service.slug)),
];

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
          {orderedServices.map((s, i) => (
            <ServiceCard key={s.slug} item={{ ...s, title: serviceSeo[s.slug]?.heading || s.title }} index={i} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
