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

// One template for every /services/:slug (services and power-electronics solutions).
export default function ServiceDetail() {
  const { slug } = useParams();
  const item = [...services, ...solutions].find((s) => s.slug === slug);
  if (!item) return <NotFound />;
  const isSolution = solutions.some((s) => s.slug === slug);
  const seo = serviceSeo[slug];
  const related = (seo?.related || []).map((relatedSlug) => [...services, ...solutions].find((s) => s.slug === relatedSlug)).filter(Boolean);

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
      {relatedProjects.length > 0 && (
        <section aria-label="Related circuit work" className="section-y">
          <div className="container-r2r">
            <h2>Related PCB and circuit work</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <article key={project.id} className="card-r2r p-5">
                  <h3>{project.name}</h3>
                  <p className="mt-2 text-sm text-r2r-muted">{project.description}</p>
                </article>
              ))}
            </div>
            <Link to="/projects" className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-r2r-navy underline underline-offset-4">Explore PCB and circuit projects</Link>
          </div>
        </section>
      )}
      <CtaBand title={seo?.ctaTitle} />
    </>
  );
}
