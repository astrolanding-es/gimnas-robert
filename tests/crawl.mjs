// Tras "pnpm build" y "pnpm start", ejecutar con node --test tests/crawl.mjs
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

const local = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3000"
const origin = "https://www.gimnasrobert.es"
const get = (path, headers) => fetch(new URL(path, local), { redirect: "manual", headers })

test("robots y sitemap son documentos de rastreo, no portadas HTML", async () => {
  const robots = await get("/robots.txt")
  assert.equal(robots.status, 200)
  assert.match(robots.headers.get("content-type"), /^text\/plain/)
  const rules = await robots.text()
  assert.match(rules, /^User-Agent: \*/im)
  assert.ok(rules.includes("Sitemap: " + origin + "/sitemap.xml"))
  const sitemap = await get("/sitemap.xml")
  assert.equal(sitemap.status, 200)
  assert.match(sitemap.headers.get("content-type"), /xml/)
  const entries = [...(await sitemap.text()).matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1])
  const urls = entries.map((entry) => entry.match(/<loc>(.*?)<\/loc>/)[1])
  assert.equal(urls.length, 22)
  assert.equal(new Set(urls).size, urls.length)
  const titles = new Set()
  for (const [i, url] of urls.entries()) {
    const { pathname, origin: host } = new URL(url)
    assert.equal(host, origin)
    const locale = pathname.split("/")[1]
    assert.ok(["es", "ca"].includes(locale))
    const page = await get(pathname)
    assert.equal(page.status, 200, pathname)
    const html = await page.text()
    assert.ok(html.includes(`<html lang="${locale}"`), pathname)
    assert.doesNotMatch(html, /<meta [^>]*content="[^"]*noindex/i)
    assert.ok(html.includes(`rel="canonical" href="${url}"`), pathname)
    const alternates = [...entries[i].matchAll(/hreflang="(ca|es)" href="([^"]+)"/gi)]
    assert.equal(new Set(alternates.map((m) => m[1])).size, 2)
    for (const [, lang, alternate] of alternates) {
      assert.ok(urls.includes(alternate))
      assert.ok(html.toLowerCase().includes(`hreflang="${lang}" href="${alternate}"`), pathname)
      if (lang === locale) assert.equal(alternate, url)
      else assert.ok(html.includes(`href="${new URL(alternate).pathname}"`))
    }
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    assert.ok(title && title.includes("Gimnàs Robert") && !title.includes("undefined"))
    titles.add(title + "|" + locale)
  }
  assert.equal(titles.size, urls.length)
})

test("idioma de entrada, enlaces antiguos y archivos inexistentes", async () => {
  for (const [path, code, target, headers] of [
    ["/", 307, "/ca", {}],
    ["/?ref=web", 307, "/es?ref=web", { "accept-language": "es-ES" }],
    ["/preus", 307, "/es/precios", { cookie: "NEXT_LOCALE=es" }],
    ["/ca/servicios?ref=web", 308, "/ca/serveis?ref=web", {}],
    ["/es/contacte", 308, "/es/contacto", {}],
  ]) {
    const response = await get(path, headers)
    assert.equal(response.status, code, path)
    const dest = new URL(response.headers.get("location"), local)
    assert.equal(dest.pathname + dest.search, target)
  }
  for (const file of ["/inexistente.html", "/inexistent.xml", "/ca/inexistent"]) {
    assert.equal((await get(file)).status, 404, file)
  }
})

test("los dos archivos de verificación conservan su contenido exacto", async () => {
  for (const file of ["googleba840f412768ae62.html", "BingSiteAuth.xml"]) {
    const response = await get("/" + file)
    assert.equal(response.status, 200)
    assert.equal(await response.text(), await readFile(new URL("../public/" + file, import.meta.url), "utf8"))
  }
})
