import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import App from './App.jsx';
import { SeoCaptureContext, SITE_URL } from './components/Seo.jsx';
import { NAV_LINKS } from './data/site.js';
import { services } from './data/services.js';
import { solutions } from './data/solutions.js';
import { articles, articlePath } from './data/blog.js';

export { SITE_URL };
export const routes = [
  ...NAV_LINKS.map(({ to }) => to),
  '/privacy-policy',
  ...articles.map(articlePath),
  ...[...services, ...solutions].map(({ slug }) => `/services/${slug}`),
];

export function render(pathname) {
  let seo;
  const markup = renderToString(
    <StaticRouter location={pathname}>
      <SeoCaptureContext.Provider value={(metadata) => { seo = metadata; }}>
        <App />
      </SeoCaptureContext.Provider>
    </StaticRouter>
  );
  if (!seo) throw new Error(`Missing SEO metadata for ${pathname}`);
  return { markup, seo };
}
