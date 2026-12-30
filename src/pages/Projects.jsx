import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { projects, projectFilters } from '../data/projects.js';

export default function Projects() {
  const [active, setActive] = useState('All');
  const { hash } = useLocation();
  useEffect(() => {
    if (projects.some((p) => `#${p.id}` === hash)) setActive('All');
  }, [hash]);
  const visible = active === 'All' ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <>
      <Seo
        title="PCB & Electronic Circuit Design Projects | R2R Global"
        description="Explore eight PCB and electronic circuit design examples for LED, SMPS, EV charging, solar and automation, with project enquiry and design review checklists."
      />
      <PageHeader
        eyebrow="Projects"
        title="PCB and electronic circuit design projects"
        text="Explore LED, power electronics, EV, solar and automation circuit examples. Use the project-specific requirements below to prepare an engineering enquiry. Confidential design files, operating ratings and test results are not published here."
      />
      <section aria-label="Project portfolio" className="section-y">
        <div className="container-r2r">
          <h2 className="mb-5">Circuit board design examples</h2>
          <div role="group" aria-label="Filter projects" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={active === f}
                onClick={() => setActive(f)}
                className={`min-h-[44px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${
                  active === f
                    ? 'border-r2r-navy bg-r2r-navy text-white'
                    : 'border-r2r-line bg-white text-r2r-muted hover:border-r2r-navy hover:text-r2r-navy'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {visible.length ? (
            <div className="grid gap-6 md:grid-cols-2">
              {visible.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} detailed />
              ))}
            </div>
          ) : (
            <p className="text-r2r-muted">No projects in this category yet.</p>
          )}
        </div>
      </section>
      <section aria-labelledby="project-programming-heading" className="section-y bg-white">
        <div className="container-r2r">
          <div className="card-r2r p-6 sm:p-8">
            <h2 id="project-programming-heading">Does your circuit project also need programming?</h2>
            <p className="mt-3 max-w-3xl text-r2r-muted">Control requirements vary by project. If you already have an authorised programming image, share the device part number and required programming quantity. If you need new control logic, share the required behaviour, interfaces and test criteria. These are separate engineering scopes.</p>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              {[
                ['IC Programming Services', '/services/ic-programming'],
                ['Microcontroller Programming Services & Firmware Development', '/services/microcontroller-programming'],
                ['Embedded Systems Development', '/services/embedded-systems-development'],
                ['PCB design project brief checklist', '/services/pcb-design#pcb-project-brief'],
              ].map(([label, to]) => (
                <li key={to}><Link to={to} className="inline-flex min-h-[44px] items-center font-semibold text-r2r-navy underline decoration-r2r-teal underline-offset-4 hover:text-r2r-deep">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
