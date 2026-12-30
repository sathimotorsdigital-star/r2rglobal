import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Reveal from '../components/Reveal.jsx';
import NotFound from './NotFound.jsx';
import { services } from '../data/services.js';
import { solutions } from '../data/solutions.js';
import { serviceSeo } from '../data/serviceSeo.js';
import { projects } from '../data/projects.js';
import { articlePath, guidesForService } from '../data/blog.js';

// A reusable brief that buyers and engineers can copy into their own project notes.
const pcbBriefFields = [
  ['Product function', 'What the board does, the inputs it receives, and the outputs it controls.'],
  ['Electrical requirements', 'Supply type and normal/minimum/maximum voltage, expected current, load characteristics and interfaces.'],
  ['Mechanical requirements', 'Board outline, height limit, mounting holes, connector locations and enclosure drawing.'],
  ['Environment and compliance', 'Expected temperature, vibration, moisture exposure and applicable product standards or tests.'],
  ['Existing design files', 'Authorised schematic, PCB layout, reference hardware, component preferences and revision history, if available.'],
  ['Firmware and interfaces', 'Controller part number, pin assignments, communication interfaces and startup or reset behaviour, if relevant.'],
  ['Prototype acceptance', 'Test conditions, measurable pass criteria, test points and the hardware needed to check the intended function.'],
  ['Manufacturing and handover', 'Expected prototype or production quantity, preferred fabricator constraints, required file formats and review milestones.'],
];

function PcbProjectBrief() {
  return (
    <section id="pcb-project-brief" aria-labelledby="pcb-brief-heading" className="section-y scroll-mt-24">
      <div className="container-r2r">
        <div className="card-r2r p-6 sm:p-8">
          <h2 id="pcb-brief-heading">PCB design project brief checklist</h2>
          <p className="mt-4 text-r2r-muted">Use this checklist before requesting a PCB design quote. Copy the fields into your project notes and mark unknown requirements for discussion; you do not need to choose components or a PCB layer count before the design review.</p>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {pcbBriefFields.map(([label, detail]) => (
              <div key={label} className="rounded-xl border border-slate-200 p-4">
                <dt className="font-semibold text-r2r-navy">{label}</dt>
                <dd className="mt-2 text-sm text-r2r-muted">{detail}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-8 text-lg font-semibold">Before approving the design for manufacture</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-r2r-muted">
            <li>Confirm the board revision, agreed schematic and enclosure dimensions.</li>
            <li>Review the fabrication files, drill data, bill of materials and assembly files as required by the manufacturing partner.</li>
            <li>Agree prototype tests and record the results against the original requirements before committing to production.</li>
          </ul>
          <p className="mt-5 text-sm text-r2r-muted">This is a planning checklist, not a substitute for design verification or product-specific safety and compliance review.</p>
          <Link to="/contact" className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-r2r-navy underline underline-offset-4">Discuss your completed project brief</Link>
        </div>
      </div>
    </section>
  );
}

// One template for every /services/:slug (services and power-electronics solutions).
export default function ServiceDetail() {
  const { slug } = useParams();
  const item = [...services, ...solutions].find((s) => s.slug === slug);
  if (!item) return <NotFound />;
  const isSolution = solutions.some((s) => s.slug === slug);
  const seo = serviceSeo[slug];
  const related = (seo?.related || []).map((relatedSlug) => [...services, ...solutions].find((s) => s.slug === relatedSlug)).filter(Boolean);

  const guides = guidesForService(slug);
  const relatedProjects = projects.filter((project) => project.relatedServices?.includes(slug));

  return (
    <>
      <Seo
        title={seo?.title || `${item.title} | R2R Global`}
        description={seo?.description || `${item.short} R2R Global, Ghaziabad.`}
      />
      <PageHeader eyebrow={isSolution ? 'Solution' : 'Service'} title={seo?.heading || item.title} text={seo?.intro || item.short} />
      <section aria-label={`${item.title} details`} className="section-y">
        <div className="container-r2r grid gap-6 lg:grid-cols-2">
          <Reveal className="card-r2r p-6 sm:p-8">
            <h2 className="text-[length:clamp(1.25rem,1.1rem+0.8vw,1.6rem)]">What we develop</h2>
            <ul className="mt-4 space-y-3">
              {item.scope.map((s) => (
                <li key={s} className="flex gap-3">
                  <Check size={18} className="mt-1 shrink-0 text-r2r-tealdark" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="card-r2r p-6 sm:p-8">
            <h2 className="text-[length:clamp(1.25rem,1.1rem+0.8vw,1.6rem)]">Typical applications</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.applications.map((a) => (
                <li key={a} className="chip">
                  {a}
                </li>
              ))}
            </ul>
            <Link
              to={isSolution ? '/solutions' : '/services'}
              className="mt-8 inline-flex min-h-[44px] items-center gap-2 font-semibold text-r2r-navy hover:text-r2r-deep"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to {isSolution ? 'solutions' : 'services'}
            </Link>
          </Reveal>
        </div>
      </section>
      {seo && (
        <section aria-label="Project information" className="section-y bg-white">
          <div className="container-r2r grid gap-6 lg:grid-cols-2">
            {seo.sections.map((section) => (
              <Reveal key={section.title} className="card-r2r p-6 sm:p-8">
                <h2 className="text-[length:clamp(1.25rem,1.1rem+0.8vw,1.6rem)]">{section.title}</h2>
                <p className="mt-4 text-r2r-muted">{section.text}</p>
              </Reveal>
            ))}
            {related.length > 0 && (
              <Reveal className="card-r2r p-6 sm:p-8">
                <h2 className="text-[length:clamp(1.25rem,1.1rem+0.8vw,1.6rem)]">Related R2R Global services</h2>
                <ul className="mt-4 space-y-3">
                  {related.map((relatedItem) => (
                    <li key={relatedItem.slug}>
                      <Link to={`/services/${relatedItem.slug}`} className="font-semibold text-r2r-navy underline decoration-r2r-teal underline-offset-4 hover:text-r2r-deep">
                        {serviceSeo[relatedItem.slug]?.heading || relatedItem.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </section>
      )}
      {slug === "pcb-design" && <PcbProjectBrief />}
      {seo?.faqs?.length > 0 && (
        <section aria-labelledby="service-faq-heading" className="section-y">
          <div className="container-r2r">
            <h2 id="service-faq-heading">{seo.heading} FAQs</h2>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {seo.faqs.map(({ q, a }) => (
                <article key={q} className="card-r2r p-6">
                  <h3 className="text-lg font-semibold">{q}</h3>
                  <p className="mt-3 text-r2r-muted">{a}</p>
                </article>
              ))}
            </div>
            <Link to="/contact" className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-r2r-navy underline underline-offset-4">Request a project quote</Link>
          </div>
        </section>
      )}
      {relatedProjects.length > 0 && (
        <section aria-label="Related circuit work" className="section-y">
          <div className="container-r2r">
            <h2>Related PCB and circuit work</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <article key={project.id} className="card-r2r p-5">
                  <h3><Link to={`/projects#${project.id}`} className="font-semibold text-r2r-navy underline decoration-r2r-teal underline-offset-4 hover:text-r2r-deep">{project.name}</Link></h3>
                  <p className="mt-2 text-sm text-r2r-muted">{project.description}</p>
                </article>
              ))}
            </div>
            <Link to="/projects" className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-r2r-navy underline underline-offset-4">Explore PCB and circuit projects</Link>
          </div>
        </section>
      )}
      {guides.length > 0 && (
        <section className="border-t border-r2r-line bg-white py-10" aria-label="Helpful project guides">
          <div className="container-r2r">
            <h2 className="text-2xl">Helpful project guides</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {guides.map((guide) => (
                <article key={guide.slug} className="card-r2r p-6">
                  <h3><Link to={articlePath(guide)} className="font-semibold text-r2r-navy underline decoration-r2r-teal underline-offset-4">{guide.title}</Link></h3>
                  <p className="mt-3 text-sm text-r2r-muted">{guide.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand title={seo?.ctaTitle} />
    </>
  );
}
