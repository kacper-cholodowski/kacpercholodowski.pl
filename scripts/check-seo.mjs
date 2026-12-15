import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = path => readFileSync("out/" + path, "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert(urls.length >= 14);
const titles = new Set();
const descriptions = new Set();
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = read(path.slice(1) + "index.html");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), "title "+url);
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(description && !descriptions.has(description), "Missing or duplicate description: "+url);
  descriptions.add(description);
  assert(html.includes('property="og:url" content="'+url+'"'), "og:url "+url);
  assert(!/<meta name="robots" content="[^"]*noindex/i.test(html), "noindex "+url);
  assert(html.includes('rel="canonical" href="'+url+'"'), "canonical "+url);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,"h1 "+url);
  for(const [,href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)){
    const dest = href.split(/[?#]/)[0].replace(/\/$/,"");
    if(dest==="/rezerwacja"||dest==="/r")continue;
    assert(existsSync("out"+dest+"/index.html"),"link "+href+" on "+url);
  }
  for(const [,data] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(data);
}
console.log("SEO OK",urls.length,"pages");
