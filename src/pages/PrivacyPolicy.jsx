import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { CALL_HREF, PRIMARY, SITE } from '../data/site.js';

function PolicySection({ title, children }) {
  return (
    <section className="border-b border-r2r-line pb-6 last:border-0">
      <h2 className="text-xl font-semibold text-r2r-navy">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-r2r-muted">{children}</div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy | R2R Global"
        description="Learn how R2R Global handles customer enquiries, Meta lead forms, website analytics, cookies and privacy requests."
      />
      <PageHeader eyebrow="Privacy" title="Privacy Policy" text="How R2R Global handles information when you visit our website or contact us about our electronics engineering services." />
      <article className="container-r2r max-w-4xl space-y-6 py-12 sm:py-16">
        <p className="text-sm text-r2r-muted">Effective date: 1 January 2027</p>
        <PolicySection title="1. Who we are">
          <p>R2R Global provides PCB design, electronic circuit development and related electronics engineering services. This policy applies to our website, business enquiries and lead forms operated by R2R Global, including forms on Facebook and Instagram.</p>
        </PolicySection>
        <PolicySection title="2. Information we collect">
          <ul className="list-disc space-y-2 pl-6">
            <li>Contact and business details you voluntarily provide, such as your name, phone number, email address, company name and location.</li>
            <li>Project information you choose to share, such as service requirements, specifications, expected quantity and timelines.</li>
            <li>Website interaction data, such as pages viewed, device and browser information, and clicks on call or WhatsApp links.</li>
            <li>Information you submit through our Meta (Facebook or Instagram) lead forms, including the contact information and answers shown in the form.</li>
          </ul>
          <p>Please do not submit passwords, payment card details or other unnecessary confidential information in an enquiry or advertising lead form.</p>
        </PolicySection>
        <PolicySection title="3. How we use your information">
          <ul className="list-disc space-y-2 pl-6">
            <li>To respond to your enquiries and contact you by phone, email or WhatsApp about the services you request.</li>
            <li>To understand project requirements, discuss feasibility, prepare quotations and coordinate requested services.</li>
            <li>To maintain business records, protect our website and understand how visitors use it.</li>
            <li>To measure the effectiveness of our advertisements and improve relevant services and communications.</li>
          </ul>
          <p>Submitting an enquiry does not require you to agree to unrelated marketing. You can ask us to stop promotional communications at any time.</p>
        </PolicySection>
        <PolicySection title="4. Cookies, analytics and advertising">
          <p>We use Google Analytics to understand website traffic and interactions. It may use cookies and device or browser information. Our Google Analytics configuration disables advertising personalization signals and records call and WhatsApp button clicks as interaction events. These click events do not establish whether a call or message was completed.</p>
          <p>We use Meta Pixel to measure advertising performance. It is enabled on our website only when you choose Allow in the advertising consent controls. You can choose Decline or change your preference using the Ad privacy button. Browser settings can also help you control cookies. These choices do not prevent access to our services.</p>
          <p>See <a className="underline hover:text-r2r-navy" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a> and <a className="underline hover:text-r2r-navy" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta’s Privacy Policy</a> for information about their respective services.</p>
        </PolicySection>
        <PolicySection title="5. Lead forms and third-party services">
          <p>When you submit a Meta lead form, the information you submit is made available to R2R Global so we can assess and respond to your enquiry. Meta also processes information through its own platforms under its applicable policies.</p>
          <p>Our website links to WhatsApp and uses Google Maps for location information. If you use those third-party services, their own privacy practices apply. We may share information with service providers as needed to operate our website, communications or requested services, or when required by applicable law. Such information should be limited to what is necessary for the relevant purpose.</p>
        </PolicySection>
        <PolicySection title="6. Data retention and security">
          <p>Enquiry and project information may be retained while it is needed to respond to requests, manage business relationships, maintain required records or resolve disputes. Retention can vary according to the nature of the information and applicable obligations.</p>
          <p>We aim to protect the information entrusted to us with reasonable safeguards. No internet transmission or storage method can be guaranteed completely secure.</p>
        </PolicySection>
        <PolicySection title="7. Your privacy choices">
          <p>You may contact us to ask about your personal information, request access or correction, request deletion where applicable, withdraw consent, or raise a privacy concern. We may need to verify your identity and consider applicable legal or record-keeping obligations before fulfilling a request.</p>
          <p>Our services are intended for business and professional enquiries, not for children. If you believe a child has submitted personal information, please contact us.</p>
        </PolicySection>
        <PolicySection title="8. Changes to this policy">
          <p>We may update this policy when our services, website features or privacy practices change. The current version and effective date will be available on this page.</p>
        </PolicySection>
        <PolicySection title="9. Contact us">
          <p>For privacy questions, requests or concerns, contact R2R Global:</p>
          <address className="not-italic">
            {SITE.addressLines.map((line) => <span className="block" key={line}>{line}</span>)}
            <a className="mt-2 inline-block font-medium underline hover:text-r2r-navy" href={CALL_HREF}>+91 {PRIMARY.display}</a>
          </address>
          <Link className="font-medium underline hover:text-r2r-navy" to="/contact">Contact R2R Global</Link>
        </PolicySection>
      </article>
    </>
  );
}
