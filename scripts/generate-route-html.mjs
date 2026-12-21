import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const SITE_URL = 'https://faizfauzan.space';

const ROUTES = [
  {
    path: '/about',
    outputFile: 'about.html',
    title: 'About Muhammad Faiz Fauzan — Experience, Education & Awards',
    description:
      'Learn more about Muhammad Faiz Fauzan (Faiz Fauzan), Computer Science student at Universitas Brawijaya, award-winning UI/UX Designer, and Frontend Developer.',
    ogType: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${SITE_URL}/about#aboutpage`,
      url: `${SITE_URL}/about`,
      name: 'About Muhammad Faiz Fauzan',
      description:
        'Background, work experience, education at Universitas Brawijaya, and UI/UX competition awards of Muhammad Faiz Fauzan.',
      mainEntity: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Muhammad Faiz Fauzan',
        url: `${SITE_URL}/`,
      },
    },
    noscriptHtml: `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.6;">
        <h1>About Muhammad Faiz Fauzan</h1>
        <p>
          Muhammad Faiz Fauzan is a Computer Science student at Universitas Brawijaya based in Malang, Indonesia,
          working as a UI/UX Designer and Frontend Developer with experience at Sequrra, Raion Community, and Fastwork.
        </p>
        <p>
          Honors include national UI/UX competition awards across HOLOGY Universitas Brawijaya, CITE UP Universitas Pertamina,
          UKSW, HMTIF UMRI, Himasi IT Unipdu, and HMIF UNMA.
        </p>
        <nav aria-label="Primary links">
          <ul>
            <li><a href="${SITE_URL}/">Home — Muhammad Faiz Fauzan</a></li>
            <li><a href="${SITE_URL}/portfolio">Portfolio &amp; Case Studies</a></li>
          </ul>
        </nav>
      </main>`,
  },
  {
    path: '/portfolio',
    outputFile: 'portfolio.html',
    title: 'Portfolio & Case Studies — Muhammad Faiz Fauzan',
    description:
      'Explore UI/UX design case studies and frontend web development projects crafted by Muhammad Faiz Fauzan (Faiz Fauzan).',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/portfolio#collectionpage`,
      url: `${SITE_URL}/portfolio`,
      name: 'Portfolio & Case Studies — Muhammad Faiz Fauzan',
      description:
        'Curated UI/UX design case studies and frontend web applications built by Muhammad Faiz Fauzan.',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Muhammad Faiz Fauzan',
        url: `${SITE_URL}/`,
      },
    },
    noscriptHtml: `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.6;">
        <h1>Portfolio &amp; Case Studies — Muhammad Faiz Fauzan</h1>
        <p>
          A curated collection of UI/UX design case studies and frontend web engineering projects crafted by Muhammad Faiz Fauzan.
        </p>
        <ul>
          <li><a href="${SITE_URL}/portfolio/cerebellum">Cerebellum — Career Readiness Learning Platform</a></li>
          <li><a href="${SITE_URL}/portfolio/mentra">Mentra — AI-Powered Adolescent Mental Health App</a></li>
          <li><a href="${SITE_URL}/portfolio/velora">Velora — Sustainable Food Waste Management Ecosystem</a></li>
          <li><a href="${SITE_URL}/portfolio/mitsaq">Mitsaq — Sharia-Based Ta'aruf Platform</a></li>
        </ul>
      </main>`,
  },
  {
    path: '/portfolio/cerebellum',
    outputFile: 'portfolio/cerebellum.html',
    title: 'Cerebellum Case Study — Muhammad Faiz Fauzan',
    description:
      'Cerebellum UI/UX design case study by Muhammad Faiz Fauzan: a career readiness accelerator for vocational high school students with structured learning paths and industry simulations.',
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Cerebellum',
      headline: 'Cerebellum Case Study',
      url: `${SITE_URL}/portfolio/cerebellum`,
      description:
        'A digital platform serving as a career readiness accelerator for vocational high school students through structured learning paths and industry project simulations.',
      datePublished: '2025',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Muhammad Faiz Fauzan',
        url: `${SITE_URL}/`,
      },
    },
    noscriptHtml: `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.6;">
        <h1>Cerebellum — UI/UX Case Study by Muhammad Faiz Fauzan</h1>
        <p>
          Cerebellum is a digital career readiness accelerator for vocational high school students featuring structured learning paths
          and industry project simulations for the Industry 5.0 era.
        </p>
        <p><a href="${SITE_URL}/portfolio">Back to Portfolio</a></p>
      </main>`,
  },
  {
    path: '/portfolio/mentra',
    outputFile: 'portfolio/mentra.html',
    title: 'Mentra Case Study — Muhammad Faiz Fauzan',
    description:
      'Mentra UI/UX design case study by Muhammad Faiz Fauzan: an AI-powered mobile app for adolescent mental health with mood tracking and personalized self-care.',
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Mentra',
      headline: 'Mentra Case Study',
      url: `${SITE_URL}/portfolio/mentra`,
      description:
        'An AI-powered mobile app for adolescent mental health featuring mood tracking, personalized self-care, and accessible support.',
      datePublished: '2025',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Muhammad Faiz Fauzan',
        url: `${SITE_URL}/`,
      },
    },
    noscriptHtml: `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.6;">
        <h1>Mentra — UI/UX Case Study by Muhammad Faiz Fauzan</h1>
        <p>
          Mentra is an AI-powered mobile application for adolescent mental health, featuring mood tracking,
          personalized self-care exercises, and accessible support resources.
        </p>
        <p><a href="${SITE_URL}/portfolio">Back to Portfolio</a></p>
      </main>`,
  },
  {
    path: '/portfolio/velora',
    outputFile: 'portfolio/velora.html',
    title: 'Velora Case Study — Muhammad Faiz Fauzan',
    description:
      'Velora UI/UX design case study by Muhammad Faiz Fauzan: an AI-powered digital ecosystem to reduce household food waste through smart inventory management and food sharing.',
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Velora',
      headline: 'Velora Case Study',
      url: `${SITE_URL}/portfolio/velora`,
      description:
        'An AI-powered digital ecosystem designed to reduce household food waste through smart inventory management, recipe recommendations, and surplus food sharing.',
      datePublished: '2025',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Muhammad Faiz Fauzan',
        url: `${SITE_URL}/`,
      },
    },
    noscriptHtml: `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.6;">
        <h1>Velora — UI/UX Case Study by Muhammad Faiz Fauzan</h1>
        <p>
          Velora is an AI-powered digital ecosystem designed to reduce household food waste through smart inventory management,
          recipe recommendations, and surplus food sharing.
        </p>
        <p><a href="${SITE_URL}/portfolio">Back to Portfolio</a></p>
      </main>`,
  },
  {
    path: '/portfolio/mitsaq',
    outputFile: 'portfolio/mitsaq.html',
    title: 'Mitsaq Case Study — Muhammad Faiz Fauzan',
    description:
      "Mitsaq UI/UX design case study by Muhammad Faiz Fauzan: a Sharia-compliant platform facilitating secure ta'aruf through structured matchmaking and pre-marital education.",
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: "Mitsaq - Sharia-Based Ta'aruf Platform",
      headline: 'Mitsaq Case Study',
      url: `${SITE_URL}/portfolio/mitsaq`,
      description:
        "A Sharia-compliant platform facilitating secure ta'aruf through structured matchmaking and pre-marital education.",
      datePublished: '2025',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Muhammad Faiz Fauzan',
        url: `${SITE_URL}/`,
      },
    },
    noscriptHtml: `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.6;">
        <h1>Mitsaq — UI/UX Case Study by Muhammad Faiz Fauzan</h1>
        <p>
          Mitsaq is a Sharia-compliant digital platform facilitating secure ta'aruf through structured matchmaking
          and pre-marital education.
        </p>
        <p><a href="${SITE_URL}/portfolio">Back to Portfolio</a></p>
      </main>`,
  },
];

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeTitleAttr = escapeAttr(route.title);
  const safeDescAttr = escapeAttr(route.description);

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);

  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${route.ogType}" />`
  );

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  const jsonLdBlock = `<script type="application/ld+json">\n${JSON.stringify(
    route.jsonLd,
    null,
    2
  )}\n    </script>`;
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    jsonLdBlock
  );

  html = html.replace(
    /<noscript>\s*<main[\s\S]*?<\/main>\s*<\/noscript>/,
    `<noscript>${route.noscriptHtml}\n    </noscript>`
  );

  return html;
}

const baseHtml = readFileSync(resolve(distDir, 'index.html'), 'utf8');

for (const route of ROUTES) {
  const outPath = resolve(distDir, route.outputFile);
  mkdirSync(dirname(outPath), { recursive: true });
  const routeHtml = buildRouteHtml(baseHtml, route);
  writeFileSync(outPath, routeHtml, 'utf8');
  console.log(`[seo-prerender] generated dist/${route.outputFile} -> canonical ${SITE_URL}${route.path}`);
}
