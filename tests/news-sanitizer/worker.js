import { NEWS_FIXTURES } from './fixtures.js';

const ALLOWED_TAGS = new Set([
  'p','br','h1','h2','h3','h4','h5','h6','ul','ol','li','strong','em','b','i',
  'blockquote','figure','figcaption','img','a','table','thead','tbody','tr','th','td','hr'
]);
const DROP_CONTENT_TAGS = new Set(['script','style','iframe','object','embed','svg','math']);
const ATTRS = {
  a: new Set(['href','target','rel','title']),
  img: new Set(['src','alt','title','width','height','loading']),
  th: new Set(['colspan','rowspan']),
  td: new Set(['colspan','rowspan'])
};
const IMAGE_ORIGIN = 'https://images.gotruckfinder.com';
const IMAGE_PREFIX = '/vehicles/content/descriptions/';

function safeHref(value) {
  if (!value) return false;
  const v = value.trim();
  if (v.startsWith('/') && !v.startsWith('//')) return true;
  if (/^mailto:/i.test(v)) return true;
  try {
    const u = new URL(v);
    return (u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password;
  } catch { return false; }
}
function safeImage(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && u.origin === IMAGE_ORIGIN &&
      u.pathname.startsWith(IMAGE_PREFIX) && !u.username && !u.password;
  } catch { return false; }
}
async function sanitize(input) {
  const rewriter = new HTMLRewriter()
    .on('*', { element(el) {
      const tag = el.tagName.toLowerCase();
      if (DROP_CONTENT_TAGS.has(tag)) { el.remove(); return; }
      if (!ALLOWED_TAGS.has(tag)) { el.removeAndKeepContent(); return; }
      const allowed = ATTRS[tag] || new Set();
      for (const [name, value] of [...el.attributes]) {
        const n = name.toLowerCase();
        if (!allowed.has(n)) { el.removeAttribute(name); continue; }
        if (tag === 'a' && n === 'href' && !safeHref(value)) el.removeAttribute(name);
        if (tag === 'img' && n === 'src' && !safeImage(value)) { el.remove(); return; }
      }
      if (tag === 'a' && el.getAttribute('target') === '_blank') {
        const rel = new Set((el.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
        rel.add('noopener'); rel.add('noreferrer');
        el.setAttribute('rel', [...rel].join(' '));
      }
    }})
    .onDocument({ comments(comment) { comment.remove(); } })
    .transform(new Response(input, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  return await rewriter.text();
}
function imageUrls(html) {
  return [...html.matchAll(/<img\b[^>]*\bsrc\s*=\s*(['"])(.*?)\1/gi)].map(m => m[2]);
}
function textContent(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ').trim();
}
function countCodePoints(value) { return Array.from(value).length; }
function normalizedText(html) {
  return textContent(html).replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>');
}

async function runTests() {
  const cases = [];
  for (const fixture of NEWS_FIXTURES) {
    const output = await sanitize(fixture.body);
    const expectedImages = fixture.image_urls;
    const actualImages = imageUrls(output);
    const checks = [
      ['source body length matches D1 LENGTH', countCodePoints(fixture.body) === fixture.body_length],
      ['sanitized body is not empty', output.trim().length > 0],
      ['article text is preserved', normalizedText(output) === normalizedText(fixture.body)],
      ['all expected images remain in original order', JSON.stringify(actualImages) === JSON.stringify(expectedImages)],
      ['no disallowed image host remains', actualImages.every(url => safeImage(url))]
    ];
    if (fixture.slug === 'truck-finder-successfully-delivers-a-30-ton-knuckle-boom-crane-to-angola') {
      checks.push(['Markdown emphasis source remains intact', output.includes('**30-ton knuckle boom truck crane**')]);
      checks.push(['paragraph text remains', output.includes('A lifting and hoisting company in Angola')]);
    }
    if (fixture.slug === 'eight-units-fuel-tanker-semi-trailer-exported-to-russia') {
      checks.push(['paragraph and strong tags remain', /<p[^>]*><strong>Professional Oil Tanker/.test(output)]);
    }
    if (fixture.slug === '6-units-isuzu-truck-mounted-aerial-work-platform-exported-to-russia') {
      checks.push(['five original image elements remain', actualImages.length === 5]);
      checks.push(['unsafe editor style attributes are removed', !/\sstyle\s*=/.test(output)]);
    }
    if (fixture.slug === 'new-aerial-platform-truck-catalog') {
      checks.push(['six original image elements remain', actualImages.length === 6]);
      checks.push(['image-first content remains image-first', /^\s*<img\b/i.test(output)]);
    }
    if (fixture.slug === 'sinotruk-heavy-duty-truck-cranes') {
      checks.push(['H1 and H2 headings remain', /<h1>/.test(output) && /<h2>/.test(output)]);
      checks.push(['lists remain', /<ul>/.test(output) && /<li>/.test(output)]);
      checks.push(['Angular and Gemini wrappers are removed', !/message-content|response-element|ng-version|_ngcontent|_nghost|attachment-container/.test(output)]);
      checks.push(['article title remains', output.includes('SINOTRUK Heavy-Duty Truck Cranes: 60–200 Ton')]);
    }
    const failures = checks.filter(([, pass]) => !pass).map(([label]) => label);
    cases.push({ slug: fixture.slug, pass: failures.length === 0, failures,
      source_body_length: fixture.body_length, actual_code_points: countCodePoints(fixture.body),
      expected_images: expectedImages.length, actual_images: actualImages.length,
      output_length: countCodePoints(output), output_preview: textContent(output).slice(0, 180) });
  }
  const result = { runtime: 'Cloudflare Workers / workerd (local isolated test worker)',
    fixture_count: NEWS_FIXTURES.length, passed: cases.filter(x => x.pass).length,
    failed: cases.filter(x => !x.pass).length, cases };
  return new Response(JSON.stringify(result, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
export default { async fetch(request) {
  const url = new URL(request.url);
  if (url.pathname === '/run-tests') return runTests();
  if (url.pathname === '/sanitize' && request.method === 'POST') {
    return new Response(await sanitize(await request.text()), { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  return new Response('Isolated news sanitizer regression worker. GET /run-tests', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}};
