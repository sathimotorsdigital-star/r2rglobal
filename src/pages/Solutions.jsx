import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SolutionCard from '../components/SolutionCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { solutions } from '../data/solutions.js';
import { serviceSeo } from '../data/serviceSeo.js';

const prioritySlugs = ['custom-power-electronics', 'smps-charger-circuit', 'ev-charger-circuit'];
const orderedSolutions = [
  ...prioritySlugs.map((slug) => solutions.find((solution) => solution.slug === slug)),
  ...solutions.filter((solution) => !prioritySlugs.includes(solution.slug)),
];

export default function Solutions() {
  return (
    <>
      <Seo
        title="Power Electronics Solutions | SMPS, EV Charger, Solar MPPT | R2R Global"
        description="SMPS charger circuit design, electric scooty / EV charger circuits, solar driver, MPPT and PWM controllers and custom power electronics development in Ghaziabad."
      />
      <PageHeader
        eyebrow="Solutions"
        title="Power electronics circuit solutions"
        text="Charger circuit design, power electronics development and custom charging circuit solutions. R2R Global provides circuit and design solutions, not finished chargers."
      />
      <section aria-label="All solutions" className="section-y">
        <div className="container-r2r grid gap-5 md:grid-cols-2">
          {orderedSolutions.map((s, i) => (
            <SolutionCard key={s.slug} item={{ ...s, title: serviceSeo[s.slug]?.heading || s.title }} index={i} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
