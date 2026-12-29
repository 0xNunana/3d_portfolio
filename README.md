# paulyaokudaya.com

Personal portfolio of Paul Yao Kudaya: a Next.js (App Router) site with a homepage, `/research` and one page per case study, deployed on Vercel from `main`.
Canonical address: <https://www.paulyaokudaya.com>.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # production build (also prerenders /llms.txt and /llms-full.txt)
```

## Where the content lives

| What | File |
| --- | --- |
| Name, URL, profile links, email | `lib/data.ts` → `siteConfig` |
| Experience, education, publications, projects, skills | `lib/data.ts` |
| Intro text, About, research directions, doctoral interests, availability | `lib/content.ts` |
| Case studies: cards, detail pages, order, figure data | `lib/caseStudies.ts` (public: never add private or unconfirmed work, even behind a flag) |
| CV PDF | `public/Paul_Yao_Kudaya-Academic-CV.pdf`, swapped with `scripts/update-cv.sh` (served at `/cv`) |
| Research engineering CV | `cv/research-engineering.html`, rendered with `scripts/build-cv.sh research` (served at `/cv/research-engineering`) |
| Software engineering CV | `cv/software-engineering.html`, rendered with `scripts/build-cv.sh software` (served at `/cv/software-engineering`) |

Components only lay this content out. Edit the text in `lib/`, not in `components/`, and the homepage,
the structured data and the AI-facing files all change together.

Text in `lib/content.ts` may use `**bold**` and `*italic*`; nothing else is interpreted (see `lib/inline.tsx`).

## llms.txt and llms-full.txt

[`llms.txt`](https://llmstxt.org/) is a proposed convention: a Markdown file at the site root that gives
language models and AI agents a short, curated summary of a site with links to the most useful pages.

- **/llms.txt**: a concise index. H1 name, blockquote summary, a few context paragraphs, then H2 sections
  (Research, Publications, Engineering work, Education, Profiles and contact, Optional) listing
  `- [name](url): notes` links.
- **/llms-full.txt**: the whole public content of the homepage as one clean Markdown document: biography,
  research questions, methods, findings and limitations, publications with DOIs, experience, education,
  skills and projects. It is also advertised from the homepage as `<link rel="alternate" type="text/markdown">`.
  `llms-full.txt` is a widely used companion convention, not part of the llms.txt proposal itself.

### How they are generated

`lib/llms.ts` builds both files from `lib/data.ts`, `lib/content.ts` and `lib/caseStudies.ts`, the same sources the homepage
renders. `app/llms.txt/route.ts` and `app/llms-full.txt/route.ts` serve them with `dynamic = 'force-static'`,
so Next.js writes them out as static files during `next build`. The output is deterministic: no clock
dates, fixed ordering. The files only link to URLs the site itself shows.

Response headers:

- `Content-Type: text/plain; charset=utf-8`
- `X-Robots-Tag: noindex`: keeps these machine-facing copies out of search results, so they don't compete
  with the homepage. It only works if crawlers can fetch the file, so `robots.txt` must keep allowing both
  paths; a `Disallow` would hide the header. `noindex` is honoured by Google and Bing. It does not stop AI
  agents or other tools from reading the files, which is the point, and it is not an access control.

### Updating them

Change the content in `lib/data.ts` or `lib/content.ts`; both files follow on the next build. Two things
are specific to the llms files:

- the one-line research summaries used in llms.txt (the `short` fields in `lib/caseStudies.ts`); update them
  when a project's status changes;
- link descriptions and section layout, which live in `lib/llms.ts`.

Keep status labels honest: say "in progress" until results exist, and set `peerReviewed: false` on
preprints and self-archived releases in `publicationsData`.

### Validating locally

```bash
npm run build && npx next start -p 3100       # terminal 1
npm run check:llms -- http://localhost:3100   # terminal 2: structure, headers, links, forbidden strings
npm run check:llms -- http://localhost:3100 --links                # also fetch every linked URL
npm run check:llms -- https://www.paulyaokudaya.com --links        # check production after a deploy
```

`scripts/check-llms.mjs` has no dependencies. It compares the files with the live homepage, `robots.txt`
and the homepage JSON-LD, not with hard-coded copy, so it keeps working when the content changes. It checks:

- **HTTP:** status 200, UTF-8 text content type, `X-Robots-Tag: noindex` on both files; the homepage
  itself is *not* noindexed, and `robots.txt` does not block the files.
- **Canonical URLs:** the homepage canonical tag, `og:url` and the JSON-LD use
  `https://www.paulyaokudaya.com`, as do all of the site's own links in the files.
- **Structure:** one H1, a blockquote, H2 link-list sections in llms.txt, balanced Markdown.
- **Duplicates:** headings within a section, list entries, and links within a section.
- **Pages:** every page in the sitemap returns 200 with its own title, canonical URL and one H1; internal links and
  section anchors resolve; the released research project is featured first.
- **DOIs:** well-formed, and each one is both linked on the homepage and present in the JSON-LD.
- **Internal anchors:** every `/#section` link exists on the homepage.
- **Status:** each publication's "peer reviewed" or "not peer reviewed" label matches its JSON-LD status;
  caveats the homepage states ("in progress", "no results reported", "not peer reviewed",
  "not clinically validated", "planned") also appear in both files.
- **Consistency with the site:** every external link appears on the site, and every figure
  (decimals, percentages) appears in the text of its pages, so no unsupported numbers.
- **Private information:** no other email addresses, secrets or env-var names, local paths or addresses,
  TODO markers, or `undefined`/`null` artefacts.
- **Determinism:** repeat fetches are byte-identical. Across builds, compare `.next/server/app/llms*.body`
  from two clean builds.
- **`--links`:** every linked URL resolves. LinkedIn answers automated requests with status 999, so check
  that link by hand.

### Deployment

Nothing extra: Vercel runs `next build`, and the two files are deployed with the site at
<https://www.paulyaokudaya.com/llms.txt> and <https://www.paulyaokudaya.com/llms-full.txt>.

### Limitations

llms.txt is a proposal, not a standard. No search engine uses it as a ranking signal, and there is no
guarantee that any AI system fetches or trusts it. It helps tools that do look for it, such as agents and
"chat with this site" integrations. Search visibility still comes from the crawlable page, `sitemap.xml`,
`robots.txt`, metadata and the JSON-LD in `lib/jsonLd.ts`, and from links to the site from elsewhere.

## SEO and structured data

- `app/layout.tsx`: default metadata; `lib/caseStudyRoute.tsx`: metadata for the other pages.
- `lib/jsonLd.ts`: the homepage JSON-LD `@graph` (case studies add their own `WebPage` and breadcrumbs):
  - `Person`, `WebSite` and `ProfilePage`, linked by `@id`;
  - each journal publication is a `ScholarlyArticle` with its DOI identifier, authors (the site owner linked
    to the `Person`), `datePublished`, pages, and `isPartOf` issue → volume → `Periodical` with ISSNs;
  - the Zenodo DOI identifies a *software* record, so it is a `SoftwareSourceCode` (version, license,
    `codeRepository`), and the paper is a `ScholarlyArticle` marked "Preprint (not peer reviewed)" that
    is part of it, without a DOI of its own.

  All of it is generated from `publicationsData`; check new entries against Crossref or the Zenodo API.
  `citation`, the list of works a paper cites, is left out because the site has no reference lists to
  draw it from.
- **ORCID:** set `siteConfig.orcid` to the full `https://orcid.org/…` URL once registered. It is then added to
  the `Person` (`sameAs` and `identifier`) and to both llms files. While it is `null`, nothing is emitted.
- `app/sitemap.ts`: `lastModified` only where a real date exists, which is the CV (`CV_UPDATED`). The homepage
  has none, because a build-time date would change on every deploy.
- `app/robots.ts`, `app/manifest.ts`, `app/opengraph-image.tsx`.
- `next.config.js`: redirects from the old `0xnunana.vercel.app` domain and old CV file names.

## Browser support

`browserslist` in `package.json` targets Safari/iOS 12+, so the build is transpiled for older Safari.
The header animates with CSS, and `app/layout.tsx` reveals animation-hidden content if JavaScript has not started after 3 seconds.
