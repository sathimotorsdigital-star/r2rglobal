import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import Seo, { SITE_URL } from '../components/Seo.jsx';
import Button from '../components/Button.jsx';
import NotFound from './NotFound.jsx';
import { articles, articlePath } from '../data/blog.js';
import { CALL_HREF, getServiceInquiry } from '../data/site.js';
import { serviceSeo } from '../data/serviceSeo.js';

const linkClass = 'font-semibold text-r2r-navy underline decoration-r2r-teal underline-offset-4 hover:text-r2r-deep';

export default function BlogArticle() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  const url = SITE_URL + articlePath(article);
  const servicePath = `/services/${article.primaryService}`;
  const inquiry = getServiceInquiry(servicePath);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    author: { '@type': 'Organization', name: 'R2R Global', url: SITE_URL + '/' },
    publisher: { '@type': 'Organization', name: 'R2R Global', url: SITE_URL + '/' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
  };
  return (
    <>
      <Seo title={article.seoTitle} description={article.description} ogType="article" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <article>
        <header className="border-b border-r2r-line bg-gradient-to-b from-white to-r2r-sky">
          <div className="container-r2r py-10 sm:py-14">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-r2r-muted">
              <Link to="/" className={linkClass}>Home</Link><span aria-hidden="true">/</span><Link to="/blog" className={linkClass}>Blog</Link><span aria-hidden="true">/</span><span aria-current="page">{article.category}</span>
            </nav>
            <h1 className="mt-6 max-w-4xl">{article.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-r2r-muted">{article.excerpt}</p>
            <p className="mt-5 text-sm text-r2r-muted">By R2R Global · <time dateTime={article.published}>{new Date(article.published + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
          </div>
        </header>
        <div className="container-r2r grid items-start gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 max-w-3xl space-y-10 leading-relaxed">
            <p className="text-lg text-r2r-ink">{article.intro}</p>
            {article.sections.map((section) => (
              <section key={section.title} className="space-y-4">
                <h2 className="text-2xl sm:text-[1.75rem]">{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-r2r-muted">{paragraph}</p>)}
                {section.bullets && <ul className="list-disc space-y-2 pl-6 text-r2r-muted">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.source && <p className="text-sm text-r2r-muted">Reference: <a href={section.source.url} className={linkClass} target="_blank" rel="noopener noreferrer">{section.source.label}</a></p>}
                {section.link && <p><Link className={linkClass} to={section.link.to}>{section.link.label}</Link></p>}
              </section>
            ))}
            <div className="rounded-2xl border border-r2r-line bg-r2r-sky p-6 sm:p-8">
              <h2 className="text-2xl">Discuss your electronics project</h2>
              <p className="mt-3 text-r2r-muted">Share your requirements, available design files, expected quantity and target timeline for a project discussion.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={inquiry.whatsappHref} variant="whatsapp" external><MessageCircle size={18} aria-hidden="true" /> Request a Quote</Button>
                <Button href={CALL_HREF} variant="secondary"><Phone size={18} aria-hidden="true" /> Call to Discuss</Button>
              </div>
              <Link className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-r2r-navy" to={servicePath}>View service details <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <aside className="card-r2r p-6 lg:sticky lg:top-24">
            <h2 className="text-xl">Related services</h2>
            <ul className="mt-4 space-y-3">{article.relatedServices.map((service) => <li key={service}><Link to={`/services/${service}`} className={linkClass}>{serviceSeo[service].heading}</Link></li>)}</ul>
            <h2 className="mt-8 text-xl">More guides</h2>
            <ul className="mt-4 space-y-3">{articles.filter((item) => item !== article).map((item) => <li key={item.slug}><Link to={articlePath(item)} className={linkClass}>{item.title}</Link></li>)}</ul>
            <Link to="/blog" className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-r2r-navy"><ArrowLeft size={16} aria-hidden="true" /> All guides</Link>
          </aside>
        </div>
      </article>
    </>
  );
}
