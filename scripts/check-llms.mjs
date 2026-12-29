#!/usr/bin/env node
// Validates /llms.txt and /llms-full.txt on a running site (local or production) against the live
// pages in the sitemap, robots.txt and the homepage JSON-LD. No dependencies.
//
//   npm run build && npx next start -p 3100                     # terminal 1
//   npm run check:llms -- http://localhost:3100                 # terminal 2
//   npm run check:llms -- http://localhost:3100 --links         # also fetch every linked URL
//   npm run check:llms -- https://www.paulyaokudaya.com --links # production, after a deploy
//
// Rules compare the files with what the website itself shows, rather than with hard-coded copy, so
// they keep working when the content changes. Exit code 1 if any check fails.

const args = process.argv.slice(2)
const base = (args.find((a) => !a.startsWith('--')) || 'http://localhost:3000').replace(/\/$/, '')
const checkLinks = args.includes('--links')

const CANONICAL = 'https://www.paulyaokudaya.com'
const FILES = ['/llms.txt', '/llms-full.txt']

let failures = 0
const fail = (msg) => { failures++; console.log(`  FAIL ${msg}`) }
const pass = (msg) => console.log(`  ok   ${msg}`)
const check = (cond, msg, detail = '') => (cond ? pass(msg) : fail(detail ? `${msg}: ${detail}` : msg))
const section = (title) => console.log(`\n${title}`)
const list = (xs, n = 5) => xs.slice(0, n).join(' | ') + (xs.length > n ? ` (+${xs.length - n} more)` : '')

const get = async (path) => {
  const res = await fetch(base + path, { redirect: 'manual' })
  return { res, text: await res.text() }
}

const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
const visibleText = (html) =>
  decode(html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')

const mdLinks = (text) => [...text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => m[2])
const DOI_LINK = /https:\/\/doi\.org\/([^\s)\]]+)/g
const VALID_DOI = /^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/

// ---------------------------------------------------------------- fetch everything once
const home = await get('/')
const homeHtml = home.text
const hrefsOf = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => decode(m[1]))
// Every HTML page listed in the sitemap; "the site" below means all of them together.
const sitemap = await get('/sitemap.xml')
const pagePaths = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => new URL(m[1]).pathname).filter((p) => p !== '/' && !p.endsWith('.pdf'))
const pages = await Promise.all(pagePaths.map(async (path) => ({ path, ...(await get(path)) })))
const siteText = [homeHtml, ...pages.map((p) => p.text)].map(visibleText).join(' ')
const homeHrefs = new Set(hrefsOf(homeHtml))
const siteHrefs = new Set([homeHtml, ...pages.map((p) => p.text)].flatMap(hrefsOf))
const homeIds = new Set([...homeHtml.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
const ldMatch = homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
const graph = ldMatch ? JSON.parse(ldMatch[1])['@graph'] || [] : []
const files = {}
for (const path of FILES) files[path] = await get(path)

console.log(`Checking ${base}`)

// ---------------------------------------------------------------- HTTP: status, type, encoding, indexing
section('HTTP responses')
for (const [path, { res, text }] of Object.entries(files)) {
  check(res.status === 200, `${path}: HTTP 200`, `got ${res.status}`)
  const ct = res.headers.get('content-type') || ''
  check(/^text\/(plain|markdown)\b/i.test(ct) && /charset=utf-8/i.test(ct), `${path}: UTF-8 text content type`, ct)
  check(!text.includes('\uFFFD'), `${path}: decodes as UTF-8 without replacement characters`)
  const xrt = (res.headers.get('x-robots-tag') || '').toLowerCase()
  check(xrt.split(/,\s*/).includes('noindex'), `${path}: X-Robots-Tag: noindex`, xrt || 'header missing')
}
check(home.res.status === 200, '/: HTTP 200', `got ${home.res.status}`)
check(!/noindex/i.test(home.res.headers.get('x-robots-tag') || ''), '/: homepage is not noindexed by header')
check(!/<meta name="robots" content="[^"]*noindex/i.test(homeHtml), '/: homepage is not noindexed by meta tag')
const robots = await get('/robots.txt')
const disallows = [...robots.text.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1])
check(!disallows.some((d) => FILES.some((f) => f.startsWith(d))), 'robots.txt: does not block the llms files (noindex needs them crawlable)', list(disallows))

// ---------------------------------------------------------------- canonical URLs
section('Canonical URLs')
const canonicalTag = homeHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
check(canonicalTag?.replace(/\/$/, '') === CANONICAL, '/: <link rel="canonical"> is the canonical domain', canonicalTag)
const ogUrl = homeHtml.match(/<meta property="og:url" content="([^"]+)"/)?.[1]
check(ogUrl?.replace(/\/$/, '') === CANONICAL, '/: og:url is the canonical domain', ogUrl)
const ldSiteUrls = graph.filter((n) => ['Person', 'WebSite', 'ProfilePage'].includes(n['@type'])).map((n) => n.url)
check(ldSiteUrls.length === 3 && ldSiteUrls.every((u) => u === CANONICAL), 'JSON-LD: Person, WebSite and ProfilePage use the canonical URL', list(ldSiteUrls))
check(robots.text.includes(`Sitemap: ${CANONICAL}/sitemap.xml`), 'robots.txt: points to the canonical sitemap')
for (const [path, { text }] of Object.entries(files)) {
  const own = mdLinks(text).filter((u) => /^https?:\/\/([^/]*\.)?paulyaokudaya\.com/.test(u))
  const off = own.filter((u) => !u.startsWith(CANONICAL))
  check(off.length === 0, `${path}: own links use ${CANONICAL}`, list(off))
  const insecure = mdLinks(text).filter((u) => !/^(https:\/\/|mailto:)/.test(u))
  check(insecure.length === 0, `${path}: all links absolute https or mailto`, list(insecure))
}

// ---------------------------------------------------------------- pages in the sitemap
section('Pages')
check(pages.length > 0, `sitemap: lists ${pages.length} pages besides the homepage`)
for (const { path, res, text } of pages) {
  check(res.status === 200, `${path}: HTTP 200`, `got ${res.status}`)
  check(text.match(/<link rel="canonical" href="([^"]+)"/)?.[1] === CANONICAL + path, `${path}: canonical is its own URL`)
  check(text.includes(`<meta property="og:url" content="${CANONICAL + path}"`) && text.includes('property="og:image"'), `${path}: og:url and og:image set`)
  check((text.match(/<h1[\s>]/g) || []).length === 1, `${path}: exactly one h1`)
}
{
  const titles = [homeHtml, ...pages.map((p) => p.text)].map((h) => h.match(/<title>([^<]*)/)?.[1])
  check(new Set(titles).size === titles.length, 'every page has its own title', list(titles))
  const internal = [...new Set([...siteHrefs].filter((h) => h.startsWith('/') && !h.startsWith('/_next')).map((h) => h.split('#')[0] || '/'))]
  const broken = (await Promise.all(internal.map(async (h) => ((await fetch(base + h)).status < 400 ? null : h)))).filter(Boolean)
  check(broken.length === 0, `${internal.length} internal links resolve`, list(broken))
  const hashes = [...siteHrefs].filter((h) => /^\/?#./.test(h)).map((h) => h.split('#')[1])
  check(hashes.every((h) => homeIds.has(h)), 'internal section links exist on the homepage', list(hashes.filter((h) => !homeIds.has(h))))
  // Featured order: the released flagship comes first.
  const order = [...homeHtml.matchAll(/href="(\/(?:research|engineering)\/[^"#]+)"/g)].map((m) => m[1])
  check(order[0] === '/research/quantised-vlm', 'homepage: the released research project is featured first', order[0])
}

// ---------------------------------------------------------------- llms.txt structure (llmstxt.org)
section('Markdown structure')
for (const [path, { text }] of Object.entries(files)) {
  const lines = text.split('\n')
  check(/^# \S/.test(lines[0]) && lines.filter((l) => /^# /.test(l)).length === 1, `${path}: exactly one H1, on the first line`)
  check(lines.slice(1).find((l) => l.trim())?.startsWith('> '), `${path}: H1 followed by a blockquote summary`)
  check(lines.some((l) => /^## \S/.test(l)), `${path}: has H2 sections`)
  check(!/\n{3,}/.test(text) && text.endsWith('\n') && !/[ \t]+$/m.test(text), `${path}: no blank-line runs or trailing spaces, ends with newline`)
  const fences = (text.match(/^```/gm) || []).length
  check(fences % 2 === 0, `${path}: code fences balanced`)
  const brokenLinks = (text.match(/\]\([^)]*$|\[[^\]]*\]\s+\(/gm) || [])
  check(brokenLinks.length === 0, `${path}: no malformed Markdown links`, list(brokenLinks))
}
{
  const text = files['/llms.txt'].text
  for (const sec of text.split(/\n(?=## )/).slice(1)) {
    const [heading, ...rest] = sec.split('\n')
    const items = rest.filter((l) => l.startsWith('- '))
    const bad = items.filter((l) => !/^- \[[^\]]+\]\([^)\s]+\)(: .+)?$/.test(l))
    check(items.length > 0 && bad.length === 0, `/llms.txt: "${heading}" is a "- [name](url): notes" list`, list(bad, 2))
  }
  check(text.length < 10_000, `/llms.txt: concise (${text.length} characters)`)
  check(text.includes(`${CANONICAL}/llms-full.txt`), '/llms.txt: links to /llms-full.txt')
}

// ---------------------------------------------------------------- duplicates
section('Duplicates')
for (const [path, { text }] of Object.entries(files)) {
  // A heading may repeat under different parents (e.g. "#### Links" per project), not within one.
  const parents = []
  const keyed = []
  for (const l of text.split('\n')) {
    const m = l.match(/^(#{1,6}) /)
    if (!m) continue
    const depth = m[1].length
    parents.length = depth - 1
    keyed.push([...parents, l].join(' > '))
    parents[depth - 1] = l
  }
  const dupH = keyed.filter((h, i) => keyed.indexOf(h) !== i)
  check(dupH.length === 0, `${path}: no duplicate headings within a section`, list(dupH))
  const items = text.split('\n').filter((l) => /^\s*- /.test(l))
  const dupI = items.filter((l, i) => items.indexOf(l) !== i)
  check(dupI.length === 0, `${path}: no duplicate list entries`, list(dupI, 2))
  for (const sec of text.split(/\n(?=## )/)) {
    const links = mdLinks(sec)
    const dupL = links.filter((u, i) => links.indexOf(u) !== i)
    check(dupL.length === 0, `${path}: "${sec.split('\n')[0].slice(0, 40)}" links each URL once`, list(dupL))
  }
}

// ---------------------------------------------------------------- DOIs
section('DOIs')
const ldDois = new Map() // doi -> node type
for (const n of graph) if (n.identifier?.propertyID === 'DOI') ldDois.set(n.identifier.value, n)
check(ldDois.size > 0 && [...ldDois.keys()].every((d) => VALID_DOI.test(d)), `JSON-LD: ${ldDois.size} DOI identifiers, all well-formed`, list([...ldDois.keys()]))
for (const n of ldDois.values()) {
  check(n['@id'] === `https://doi.org/${n.identifier.value}` && n.identifier.url === n['@id'], `JSON-LD: ${n.identifier.value} @id/url/identifier agree`)
}
for (const [path, { text }] of Object.entries(files)) {
  const dois = [...new Set([...text.matchAll(DOI_LINK)].map((m) => m[1]))]
  check(dois.every((d) => VALID_DOI.test(d)), `${path}: DOIs well-formed`, list(dois.filter((d) => !VALID_DOI.test(d))))
  const unknown = dois.filter((d) => !ldDois.has(d) || !homeHrefs.has(`https://doi.org/${d}`))
  check(unknown.length === 0, `${path}: every DOI is linked on the homepage and in its JSON-LD`, list(unknown))
}

// ---------------------------------------------------------------- internal anchors
section('Internal links')
for (const [path, { text }] of Object.entries(files)) {
  const anchors = mdLinks(text).filter((u) => u.startsWith(`${CANONICAL}/#`)).map((u) => u.split('#')[1])
  const missing = anchors.filter((a) => !homeIds.has(a))
  check(missing.length === 0, `${path}: ${anchors.length} homepage anchors all exist`, list(missing))
}

// ---------------------------------------------------------------- research status
section('Research and publication status')
const peerReviewed = (n) => n['@type'] === 'ScholarlyArticle' && /peer reviewed/i.test(n.creativeWorkStatus || '') && !/not peer reviewed|preprint/i.test(n.creativeWorkStatus || '')
for (const n of graph.filter((x) => x['@type'] === 'ScholarlyArticle')) {
  check(!!n.creativeWorkStatus, `JSON-LD: "${n.name.slice(0, 50)}…" states its status`, 'creativeWorkStatus missing')
}
for (const [path, { text }] of Object.entries(files)) {
  const lines = text.split('\n')
  for (const [doi, node] of ldDois) {
    lines.forEach((line, i) => {
      if (!line.includes(`doi.org/${doi}`) || !line.trim().startsWith('-')) return
      // The entry plus its indented sub-items.
      let window = line
      for (let j = i + 1; j < lines.length && /^\s+- /.test(lines[j]); j++) window += ' ' + lines[j]
      if (!/peer.reviewed/i.test(window)) return // a plain link (e.g. "Zenodo archive"), not a publication entry
      const says = /not peer reviewed/i.test(window) ? 'not peer reviewed' : 'peer reviewed'
      const truth = peerReviewed(node) ? 'peer reviewed' : 'not peer reviewed'
      check(says === truth, `${path}: ${doi} labelled "${says}"`, `JSON-LD says ${truth}`)
    })
  }
}
// Caveats the homepage states must survive into both files (no silent upgrade of status).
const CAVEATS = [/in progress/i, /no results (are )?reported/i, /not (yet )?peer reviewed/i, /not clinically validated/i, /planned/i]
for (const re of CAVEATS) {
  if (!re.test(siteText)) continue
  for (const [path, { text }] of Object.entries(files)) check(re.test(text), `${path}: keeps the site caveat ${re}`)
}

// ---------------------------------------------------------------- consistency with the website
section('Consistency with the visible website')
for (const [path, { text }] of Object.entries(files)) {
  const external = mdLinks(text).filter((u) => u.startsWith('https://') && !u.startsWith(CANONICAL))
  const notOnSite = external.filter((u) => !siteHrefs.has(u))
  check(notOnSite.length === 0, `${path}: every external link also appears on the site`, list(notOnSite))
  const mail = mdLinks(text).filter((u) => u.startsWith('mailto:'))
  check(mail.every((u) => homeHrefs.has(u)), `${path}: mailto links match the homepage`, list(mail))
  // Every reported figure (decimals and percentages) must be one the homepage shows.
  const figures = [...new Set(text.replace(DOI_LINK, '').match(/\b\d+\.\d+\b|\b\d+(\.\d+)?%/g) || [])]
  const unsupported = figures.filter((f) => !siteText.includes(f))
  check(unsupported.length === 0, `${path}: ${figures.length} figures all appear on the site`, list(unsupported))
}
for (const n of graph.filter((x) => x['@type'] === 'ScholarlyArticle')) {
  const inAll = visibleText(homeHtml).includes(n.name) && Object.values(files).every(({ text }) => text.includes(n.name))
  check(inAll, `"${n.name.slice(0, 50)}…": title identical on homepage, JSON-LD and both files`)
}

// ---------------------------------------------------------------- private information and secrets
section('Private information and secrets')
const publicEmails = new Set([...homeHrefs].filter((h) => h.startsWith('mailto:')).map((h) => h.slice(7).toLowerCase()))
const FORBIDDEN = [
  [/0xnunana\.vercel\.app/i, 'old Vercel domain'],
  [/localhost|127\.0\.0\.1|\b(10|192\.168)\.\d+\.\d+\.\d+\b/i, 'local or private network address'],
  [/process\.env|NEXT_PUBLIC_|RESEND|api[_-]?key|secret|passw(or)?d|bearer\s|BEGIN [A-Z ]*PRIVATE KEY|\b(sk|pk|ghp|gho|xox[bp])[-_][A-Za-z0-9]{10,}/i, 'secret or env-var reference'],
  [/\/home\/|\/Users\/|[A-Z]:\\|\.env\b/, 'local file path'],
  [/\bTODO\b|\bFIXME\b|\bXXX\b/, 'internal note marker'],
  [/\bundefined\b|\bnull\b|\[object Object\]|\bNaN\b/, 'template artefact'],
]
for (const [path, { text }] of Object.entries(files)) {
  for (const [re, label] of FORBIDDEN) check(!re.test(text), `${path}: no ${label}`, text.match(re)?.[0])
  const emails = [...new Set((text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || []).map((e) => e.toLowerCase()))]
  const extra = emails.filter((e) => !publicEmails.has(e))
  check(extra.length === 0, `${path}: only email addresses the homepage publishes`, list(extra))
}

// ---------------------------------------------------------------- determinism
section('Determinism')
for (const path of FILES) {
  const again = await get(path)
  check(again.text === files[path].text, `${path}: byte-identical on repeat fetch`)
}

// ---------------------------------------------------------------- external links (optional)
if (checkLinks) {
  const urls = [...new Set(Object.values(files).flatMap(({ text }) => mdLinks(text)))].filter((u) => u.startsWith('https://'))
  section(`Linked URLs (${urls.length})`)
  await Promise.all(
    urls.map(async (u) => {
      // Own-site URLs are checked on the server under test, so a local run validates the new build.
      const target = u.startsWith(CANONICAL) ? base + u.slice(CANONICAL.length) : u
      // Some hosts (Zenodo) reject Node's default user agent; identify the checker plainly instead.
      const opts = { redirect: 'follow', headers: { 'User-Agent': 'check-llms/1.0 (link checker)' } }
      try {
        let res = await fetch(target, { ...opts, method: 'HEAD', signal: AbortSignal.timeout(15000) })
        if (res.status >= 400) res = await fetch(target, { ...opts, signal: AbortSignal.timeout(15000) })
        if (res.status === 999) return pass(`${u} -> 999 (LinkedIn blocks automated checks; verify by hand)`)
        check(res.status < 400, `${u} -> ${res.status}`)
      } catch (e) {
        fail(`${u} -> ${e.cause?.code || e.name}`)
      }
    })
  )
}

console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed')
process.exit(failures ? 1 : 0)
