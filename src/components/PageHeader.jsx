import { useLocation } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import Button from './Button.jsx';
import { CALL_HREF, getServiceInquiry } from '../data/site.js';
import Reveal from './Reveal.jsx';
import TraceBackground from './TraceBackground.jsx';

export default function PageHeader({ eyebrow, title, text }) {
  const inquiry = getServiceInquiry(useLocation().pathname);
  return (
    <section className="relative overflow-hidden border-b border-r2r-line bg-gradient-to-b from-white to-r2r-sky">
      <TraceBackground className="opacity-60" />
      <div className="container-r2r relative py-12 sm:py-16 lg:py-20">
        <Reveal className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-r2r-tealdark">
              <span className="h-px w-6 bg-r2r-teal" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1>{title}</h1>
          {text && <p className="mt-4 text-base text-r2r-muted sm:text-lg">{text}</p>}
          {inquiry && (
            <div className="mt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={inquiry.whatsappHref} variant="whatsapp" external>
                  <MessageCircle size={18} aria-hidden="true" /> Request a Quote
                </Button>
                <Button href={CALL_HREF} variant="secondary">
                  <Phone size={18} aria-hidden="true" /> Call to Discuss
                </Button>
              </div>
              <p className="mt-3 text-sm text-r2r-muted">Share your project requirements and expected timeline. No form required.</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
