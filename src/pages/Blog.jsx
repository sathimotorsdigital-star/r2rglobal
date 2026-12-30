import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { articles, articlePath } from '../data/blog.js';
import { serviceSeo } from '../data/serviceSeo.js';

const serviceSlugs = ['pcb-design', 'circuit-design', 'custom-circuit-development', 'microcontroller-programming', 'ic-programming', 'embedded-systems-development', 'led-pcb', 'custom-power-electronics', 'smps-charger-circuit', 'ev-charger-circuit'];

export default function Blog() {
  return (
    <>
      <Seo title="Electronics Engineering & PCB Design Blog | R2R Global" description="Practical electronics engineering guides for businesses planning PCB design, circuit development, IC programming, firmware and embedded systems projects." />
      <PageHeader title="Electronics engineering blog" text="Practical guides for product teams, manufacturers and businesses planning their next electronics development project." />
      <section className="section-y" aria-label="Latest articles">
        <div className="container-r2r">
          <h2>Latest guides</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <article className="card-r2r flex flex-col p-6 sm:p-8" key={article.slug}>
                <div className="flex items-center gap-3 text-sm text-r2r-tealdark">
                  <BookOpen size={20} aria-hidden="true" />
                  <span className="font-semibold">{article.category}</span>
                  <time className="ml-auto text-xs text-r2r-muted" dateTime={article.published}>{new Date(article.published + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time>
                </div>
                <h3 className="mt-6 text-2xl"><Link to={articlePath(article)} className="hover:text-r2r-navy">{article.title}</Link></h3>
                <p className="mt-3 flex-1 text-r2r-muted">{article.excerpt}</p>
                <Link className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-r2r-navy" to={articlePath(article)}>Read guide <ArrowRight size={18} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-r2r-line bg-white py-12">
        <div className="container-r2r">
          <h2>Explore our engineering services</h2>
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceSlugs.map((slug) => (
              <li key={slug}><Link to={`/services/${slug}`} className="inline-flex min-h-[44px] items-center gap-2 font-medium text-r2r-navy hover:underline"><ArrowRight size={16} className="shrink-0" aria-hidden="true" />{serviceSeo[slug].heading}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
