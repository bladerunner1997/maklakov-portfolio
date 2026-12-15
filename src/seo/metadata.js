const metaConfig = {
  home: {
    title: "HONGQI HS3 — технические характеристики",
    description: "HONGQI HS3 (2026): 4665×1900×1668 мм, колесная база 2770 мм, 156 л. с.",
  },
  about: {
    title: "HONGQI HS5 — технические характеристики",
    description: "HONGQI HS5 (2026): 4785×1905×1700 мм, колесная база 2870 мм, 245 л. с.",
  },
 
};

export function updateMetaTags(namespace) {
  const meta = metaConfig[namespace];
  
  if (!meta) return;

  // Title
  document.title = meta.title;

  // Description
  updateOrCreateMeta('name', 'description', meta.description);

  // Keywords
//   updateOrCreateMeta('name', 'keywords', meta.keywords);

  // Open Graph
//   updateOrCreateMeta('property', 'og:title', meta.title);
//   updateOrCreateMeta('property', 'og:description', meta.description);
//   updateOrCreateMeta('property', 'og:image', meta.ogImage);
//   updateOrCreateMeta('property', 'og:url', window.location.href);
//   updateOrCreateMeta('property', 'og:type', 'website');

//   updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
//   updateOrCreateMeta('name', 'twitter:title', meta.title);
//   updateOrCreateMeta('name', 'twitter:description', meta.description);
//   updateOrCreateMeta('name', 'twitter:image', meta.ogImage);
}

function updateOrCreateMeta(attr, key, content) {
  let element = document.querySelector(`meta[${attr}="${key}"]`);
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
}

export default { updateMetaTags, metaConfig };