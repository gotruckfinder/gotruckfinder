const ALLOWED_TAGS = new Set([
  "p", "br", "h1", "h2", "h3", "h4", "h5", "h6",
  "ul", "ol", "li", "strong", "em", "b", "i",
  "blockquote", "figure", "figcaption", "img", "a",
  "table", "thead", "tbody", "tr", "th", "td", "hr"
]);
const DROP_CONTENT_TAGS = new Set([
  "script", "style", "iframe", "object", "embed", "svg", "math"
]);
const ATTRS = {
  a: new Set(["href", "target", "rel", "title"]),
  img: new Set(["src", "alt", "title", "width", "height", "loading"]),
  th: new Set(["colspan", "rowspan"]),
  td: new Set(["colspan", "rowspan"])
};
const IMAGE_ORIGIN = "https://images.gotruckfinder.com";
const IMAGE_PREFIX = "/vehicles/content/descriptions/";

function safeHref(value) {
  if (!value) return false;
  const v = value.trim();
  if (v.startsWith("/") && !v.startsWith("//")) return true;
  if (/^mailto:/i.test(v)) return true;
  try {
    const u = new URL(v);
    return (u.protocol === "https:" || u.protocol === "http:") &&
      !u.username && !u.password;
  } catch { return false; }
}
function safeImage(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" &&
      u.origin === IMAGE_ORIGIN &&
      u.pathname.startsWith(IMAGE_PREFIX) &&
      !u.username && !u.password;
  } catch { return false; }
}

async function sanitize(input) {
  const rewriter = new HTMLRewriter()
    .on("*", {
      element(el) {
        const tag = el.tagName.toLowerCase();
        if (DROP_CONTENT_TAGS.has(tag)) {
          el.remove();
          return;
        }
        if (!ALLOWED_TAGS.has(tag)) {
          el.removeAndKeepContent();
          return;
        }
        const allowed = ATTRS[tag] || new Set();
        for (const [name, value] of [...el.attributes]) {
          const n = name.toLowerCase();
          if (!allowed.has(n)) {
            el.removeAttribute(name);
            continue;
          }
          if (tag === "a" && n === "href" && !safeHref(value)) {
            el.removeAttribute("href");
          }
          if (tag === "img" && n === "src" && !safeImage(value)) {
            el.remove();
            return;
          }
        }
        if (tag === "a" && el.getAttribute("target") === "_blank") {
          const rel = new Set((el.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
          rel.add("noopener");
          rel.add("noreferrer");
          el.setAttribute("rel", [...rel].join(" "));
        }
      }
    })
    .onDocument({
      comments(comment) {
        comment.remove();
      }
    })
    .transform(new Response(input, { headers: { "content-type": "text/html; charset=utf-8" } }));
  return await rewriter.text();
}

function has(s, part) { return s.includes(part); }

async function runTests() {
  const cases = [];
  async function test(name, input, checks) {
    const output = await sanitize(input);
    const failures = checks.filter(([label, fn]) => !fn(output)).map(([label]) => label);
    cases.push({ name, pass: failures.length === 0, failures, output });
  }

  await test("deep unknown wrappers preserve allowed descendants",
    '<message-content><response-element><section><h1>Truck cranes</h1><p>A <strong>safe</strong> paragraph.</p><ul><li>One</li></ul></section></response-element></message-content>',
    [["h1 retained", s => has(s, "<h1>Truck cranes</h1>")],
     ["nested strong retained", s => has(s, "<strong>safe</strong>")],
     ["list retained", s => has(s, "<li>One</li>")],
     ["unknown wrappers removed", s => !/message-content|response-element|section/.test(s)] ]);

  await test("dangerous elements and contents are removed",
    '<p>before</p><script>alert(1)</script><style>body{display:none}</style><iframe>frame-secret</iframe><object>object-secret</object><embed src="https://evil.example/payload"><svg><text>svg-secret</text></svg><p>after</p>',
    [["safe text retained", s => has(s, "before") && has(s, "after")],
     ["dangerous element contents removed", s => !/alert\(1\)|display:none|frame-secret|object-secret|svg-secret/.test(s)],
     ["void embed element removed", s => !/<embed\b/i.test(s)] ]);

  await test("event attributes and unsafe protocols are removed",
    '<p onclick="evil()">Text</p><img src="https://images.gotruckfinder.com/vehicles/content/descriptions/a.jpg" onerror="evil()" style="x"><a href="javascript:alert(1)" onclick="evil()">bad link</a><a href="https://example.com/good" target="_blank">good link</a>',
    [["event/style attributes removed", s => !/onclick|onerror|style=/.test(s)],
     ["unsafe href removed", s => !/javascript:/i.test(s)],
     ["safe image retained", s => has(s, 'src="https://images.gotruckfinder.com/vehicles/content/descriptions/a.jpg"')],
     ["blank target protected", s => /rel="[^"]*noopener[^"]*noreferrer|rel="[^"]*noreferrer[^"]*noopener/.test(s)] ]);

  await test("untrusted image host is removed",
    '<p>before</p><img src="https://images.gotruckfinder.com.evil.example/vehicles/content/descriptions/x.jpg"><p>after</p>',
    [["spoofed host image removed", s => !/<img/.test(s)],
     ["surrounding text retained", s => has(s, "before") && has(s, "after")] ]);

  await test("comments and void elements",
    '<!--comment--><p>Text<br><img src="https://images.gotruckfinder.com/vehicles/content/descriptions/a.jpg" alt="A"></p>',
    [["comment removed", s => !has(s, "comment")],
     ["br retained", s => /<br\s*\/?\s*>/.test(s)],
     ["img retained", s => has(s, "<img")] ]);

  const results = {
    runtime: "Cloudflare Workers / workerd (wrangler dev test worker)",
    passed: cases.filter(x => x.pass).length,
    failed: cases.filter(x => !x.pass).length,
    cases
  };
  return new Response(JSON.stringify(results, null, 2), {
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/run-tests") return runTests();
    if (url.pathname === "/sanitize" && request.method === "POST") {
      const input = await request.text();
      return new Response(await sanitize(input), {
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }
    return new Response("HTMLRewriter isolated test worker. GET /run-tests", {
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
