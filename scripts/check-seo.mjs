import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = path => readFileSync("out/" + path, "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert(urls.length >= 14);
const titles = new Set();
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = read(path.slice(1) + "index.html");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), "title "+url);
  titles.add(title);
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
