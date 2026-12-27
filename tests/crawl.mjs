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
    assert.doesNotMatch(html, /<a [^>]*href="#"/)
    assert.ok(html.includes('href="/' + locale + '/mapa-web"'))
    assert.ok(html.includes('href="https://www.astrolanding.es/proyectos/gimnas-robert"'))
    const logos = [...html.matchAll(/<img [^>]+logo-gimnas-robert.png[^>]*>/g)]
    assert.equal(logos.length, 2)
    for (const [img] of logos) {
      assert.match(img, /alt="[^"]+"/)
      assert.match(img, /aria-hidden="true"/)
    }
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
    // Sin idioma preferido (Googlebot) la redirección es permanente, para que indexe /ca y no "/".
    ["/", 308, "/ca", {}],
    ["/preus", 308, "/ca/preus", {}],
    ["/", 307, "/ca", { "accept-language": "ca-ES" }],
    ["/?ref=web", 307, "/es?ref=web", { "accept-language": "es-ES" }],
    ["/preus", 307, "/es/precios", { cookie: "NEXT_LOCALE=es" }],
    ["/ca/servicios?ref=web", 308, "/ca/serveis?ref=web", {}],
    ["/es/contacte", 308, "/es/contacto", {}],
  ]) {
    const response = await get(path, headers)
    assert.equal(response.status, code, path)
    const dest = new URL(response.headers.get("location"), local)
    assert.equal(dest.pathname + dest.search, target)
    if (!/^\/(ca|es)\//.test(path)) assert.equal(response.headers.get("cache-control"), "private, no-store")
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

test("la entidad del gimnasio coincide con los datos públicos en ambos idiomas", async () => {
  for (const path of ["/ca", "/es", "/ca/horaris", "/es/horarios", "/ca/contacte", "/es/contacto", "/ca/preus", "/es/precios"]) {
    const html = await (await get(path)).text()
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    assert.equal(blocks.length, 1, path)
    const graph = JSON.parse(blocks[0][1])["@graph"]
    const gym = graph.find((e) => e["@type"] === "ExerciseGym")
    const page = graph.find((e) => e["@id"] === origin + path + "#webpage")
    assert.equal(page.url, origin + path)
    assert.equal(gym["@id"], origin + "/#gimnas")
    assert.equal(gym.url, origin + "/ca")
    assert.equal(page.about["@id"], gym["@id"])
    assert.equal(page.inLanguage, path.split("/")[1])
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0]
    for (const field of ["streetAddress", "postalCode", "addressLocality", "addressRegion"]) {
      assert.ok(footer.includes(gym.address[field]), field)
    }
    assert.ok(footer.includes(gym.email))
    assert.ok(footer.replace(/\s/g, "").includes(gym.telephone))
    assert.equal(gym.address.addressCountry, "ES")
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "")
    assert.ok(visible.includes(gym.priceRange))
    assert.ok(gym.priceRange.includes("39–55 €/mes"))
    if (path.endsWith("precios") || path.endsWith("preus")) {
      for (const price of ["39€", "45€", "46€", "55€", "60€", "80€"]) assert.ok(visible.includes(price))
    }
    for (const asset of [gym.image, gym.logo]) {
      assert.equal(new URL(asset).origin, origin)
      assert.match((await get(new URL(asset).pathname)).headers.get("content-type"), /^image\//)
    }
  }
})

test("días de clase y horas de sala y recepción se distinguen en cada idioma", async () => {
  for (const path of ["/ca", "/es", "/ca/horaris", "/es/horarios"]) {
    const html = (await (await get(path)).text()).match(/<main[\s\S]*?<\/main>/)[0]
    const es = path.startsWith("/es")
    assert.ok(html.includes(es ? "Lunes, martes y jueves" : "Dilluns, dimarts i dijous"))
    assert.doesNotMatch(html, es ? /Dilluns|Dimarts|Dijous/ : /Lunes|Martes|Jueves/)
    if (path.includes("/hora")) {
      for (const time of ["5:00", "22:00", "6:30", "13:00", "9:00", "14:00", "17:00", "21:45"]) {
        assert.ok(html.includes(time))
      }
      assert.ok(html.includes(es ? "La recepción" : "La recepció"))
    }
  }
})

test("peso de las imágenes de portada e iconos cuadrados del manifiesto", async () => {
  const html = await (await get("/ca")).text()
  const picture = html.match(/<picture>[\s\S]*?<\/picture>/)[0]
  assert.match(picture, /fetchpriority="high"/i)
  assert.doesNotMatch(picture, /loading="lazy"/)
  const paths = [...picture.matchAll(/(?:srcset|src)="([^"]+)"/gi)].map(m => m[1])
  assert.equal(new Set(paths).size, 2)
  for (const path of paths) {
    const image = await get(path)
    assert.equal(image.headers.get("content-type"), "image/avif")
    assert.ok((await image.arrayBuffer()).byteLength < 160 * 1024, path)
  }
  for (const icon of (await (await get("/manifest.json")).json()).icons) {
    const bytes = Buffer.from(await (await get(icon.src)).arrayBuffer())
    const width = bytes.readUInt32BE(16)
    const height = bytes.readUInt32BE(20)
    assert.equal(width, height)
    assert.equal(icon.sizes, width + "x" + height)
  }
})
