// Builds /llms.txt and /llms-full.txt (https://llmstxt.org/) from the same data the homepage renders,
// so the AI-facing summary can never drift from the public site. Served by app/llms.txt/route.ts and
// app/llms-full.txt/route.ts, which are prerendered at build time.
//
// Output must stay deterministic (no dates from the clock, stable ordering) and must only contain
// what the public site already shows. Validate with: npm run check:llms (see README).

import {
  siteConfig,
  CV_PATH,
  RESEARCH_CV_PATH,
  SOFTWARE_CV_PATH,
  experiencesData,
  educationData,
  publicationsData,
  projectsData,
  skillsData,
  type SkillLevel,
} from '@/lib/data'
import { profile, aboutParagraphs, researchInterests, researchIntro, directions, directionsIntro, doctoral, training } from '@/lib/content'
import { caseStudies, researchStudies, boxpower, dermamnist, fourState, proposedPipeline, vlmResearch, type CaseStudy } from '@/lib/caseStudies'

const site = siteConfig.url
const page = (hash: string) => `${site}/${hash}`
const doiUrl = (doi: string) => `https://doi.org/${doi}`

// "- [name](url): notes", the spec's file-list item.
const item = (name: string, url: string, notes?: string) => `- [${name}](${url})${notes ? `: ${notes}` : ''}`
const bullets = (items: readonly string[]) => items.map((t) => `- ${t}`).join('\n')

const publicationStatus = (p: (typeof publicationsData)[number]) => p.status

const citation = (p: (typeof publicationsData)[number]) =>
  `${p.authors.join(', ')}. ${p.title}. *${p.venue}*, ${p.details}. ${p.date}. DOI: [${p.doi}](${doiUrl(p.doi)})`

const skillLevel: Record<SkillLevel, string> = {
  production: 'used in shipped production work',
  research: 'used in research / MSc projects',
  learning: 'currently developing',
}

const header = () =>
  [
    `# ${siteConfig.name}`,
    '',
    `> ${profile.positioning}`,
    '',
    `${siteConfig.name}: ${profile.headline}. Focus: ${profile.tagline}.`,
    '',
    profile.pitch,
    '',
    profile.academicContext,
    '',
    profile.scope,
  ].join('\n')

export function buildLlmsTxt(): string {
  const [vlmPub, vetPub] = [
    publicationsData.find((p) => p.release)!,
    publicationsData.find((p) => p.peerReviewed)!,
  ]

  return [
    header(),
    '',
    `Research interests: ${researchInterests.join('; ')}.`,
    '',
    `${profile.availability} ${profile.timing}`,
    '',
    'Status labels below are deliberate: "in progress" work has no final results, "planned" work is not built, and "not peer reviewed" marks a self-archived research release.',
    '',
    '## Research',
    '',
    ...researchStudies.map((c) => item(c.title, site + c.path, `${c.status}. ${c.short}`)),
    item('Quantised VLM grounding: code, paper and run outputs', vlmResearch.links[1].url, 'Reproducible code, the paper PDF and raw run outputs for the first study above.'),
    item('All research', `${site}/research`, 'All research projects and publications on one page.'),
    '',
    '## Research directions',
    '',
    item('Research Directions', page('#research-directions'), `${directions.map((d) => d.title).join('; ')}. Each separates existing work from topics still being explored.`),
    item(doctoral.title, page('#doctoral-research'), `Looking for a funded PhD position. Fields: ${doctoral.fields.join('; ')}.`),
    ...training.flatMap((e) => (e.url ? [item(`${e.name} (certificate)`, new URL(e.url, site).href, `${e.detail}.`)] : [])),
    '',
    '## Publications',
    '',
    item(vetPub.title, doiUrl(vetPub.doi), `${vetPub.venue}, ${vetPub.details} (${vetPub.date}). ${publicationStatus(vetPub)}; co-author, from undergraduate research in Agricultural Biotechnology.`),
    item(
      vlmPub.title,
      doiUrl(vlmPub.doi),
      `${vlmPub.venue}, ${vlmPub.date}. ${publicationStatus(vlmPub)}; sole author. The DOI identifies the Zenodo software record (v${vlmPub.release!.version}) that contains the paper.`
    ),
    item('Google Scholar profile', siteConfig.scholar, 'Publication list and citations.'),
    '',
    '## Engineering work',
    '',
    item(boxpower.title, site + boxpower.path, boxpower.short),
    item(
      'Professional experience',
      page('#experience'),
      experiencesData.map((e) => `${e.title}, ${e.location.split(' · ')[0]} (${e.date})`).join('; ') + '.'
    ),
    item('DermaMNIST classifier web app', dermamnist.links[0].url, 'Live demo: FastAPI + PyTorch inference service with a Next.js frontend. Educational only, not clinically validated.'),
    item('Selected commercial engineering', page('#engineering'), `Client websites and applications: ${projectsData.map((p) => p.title).join(', ')}.`),
    item('Skills', page('#skills'), 'Skills grouped by evidence level: production, research or still learning.'),
    '',
    '## Education',
    '',
    item(
      'Education',
      page('#education'),
      educationData.map((e) => `${e.degree}, ${e.school} (${e.date})`).join('; ') + '.'
    ),
    item('Research engineering CV (PDF)', `${site}/cv/research-engineering`, 'Short address, always the latest version.'),
    item('Software engineering CV (PDF)', `${site}/cv/software-engineering`, 'Short address, always the latest version.'),
    item('Academic CV (PDF)', `${site}/cv`, 'Short address, always the latest version.'),
    '',
    '## Profiles and contact',
    '',
    item('GitHub', siteConfig.github, 'Research code and engineering projects.'),
    item('LinkedIn', siteConfig.linkedin, 'Professional profile.'),
    ...(siteConfig.orcid ? [item('ORCID', siteConfig.orcid, 'Persistent researcher identifier.')] : []),
    item('Email', `mailto:${siteConfig.email}`, 'Preferred contact channel.'),
    '',
    '## Optional',
    '',
    item('Full profile in Markdown', `${site}/llms-full.txt`, 'Complete biography, research methods and findings, publications, experience, education and skills in one file.'),
    item('Homepage', `${site}/`, 'The human-facing portfolio this file summarises.'),
    '',
  ].join('\n')
}

export function buildLlmsFullTxt(): string {
  const out: string[] = []
  const h2 = (t: string) => out.push('', `## ${t}`, '')
  const h3 = (t: string) => out.push('', `### ${t}`, '')
  const h4 = (t: string) => out.push('', `#### ${t}`, '')
  const p = (t: string) => out.push(t)

  out.push(header())
  p('')
  p(`This file consolidates the public content of ${site}/ for language models. The short index is at ${site}/llms.txt.`)

  h2('About')
  aboutParagraphs.forEach((t, i) => (i ? out.push('', t) : out.push(t)))
  p('')
  p(`**Research interests:** ${researchInterests.join(' · ')}`)
  p('')
  p(`**Looking for:** ${profile.availability} ${profile.timing}`)

  h2('Research Directions')
  p(directionsIntro)
  directions.forEach((d) => {
    h3(d.title)
    p(d.summary)
    p('')
    p(`${d.workHeading ?? 'Work so far'}:`)
    p('')
    p(bullets(d.work.map((w) => `${w.text} (${w.link}).`)))
    p('')
    p(`${d.interestsHeading ?? 'Also exploring'}: ${d.interests.join('; ')}.`)
    if (d.note) out.push('', d.note)
  })
  h3(doctoral.title)
  doctoral.paragraphs.forEach((t) => out.push(t, ''))
  p(`Fields I am considering: ${doctoral.fields.join('; ')}.`)
  h3('Related training')
  p(bullets(training.map((e) => `${e.url ? `[${e.name}](${new URL(e.url, site).href})` : e.name}: ${e.detail}`)))

  h2('Case studies')
  p(researchIntro)
  const study = (c: CaseStudy) => {
    h3(c.title)
    p(`*${c.subtitle}*`)
    p('')
    p(bullets([`**Status:** ${c.status}`, `**Role:** ${c.role} (${c.collaboration})`, `**Dates:** ${c.dates}`, `**Page:** ${site}${c.path}`]))
    p('')
    p(`**Question:** ${c.question}`)
    c.summary.forEach((t) => out.push('', t))
    if (c.results) {
      h4(c.results.heading)
      p(bullets(c.results.items))
      if (c.results.note) out.push('', c.results.note)
      const t = c.results.table
      if (t) {
        const line = (cells: readonly string[]) => `| ${cells.join(' | ')} |`
        out.push('', `${t.caption}:`, '', line(t.head), line(t.head.map(() => '---')), ...t.rows.map(line), '', t.note)
      }
    }
    if (c.figure === 'four-state') {
      out.push('', 'Defects that Qwen3-VL-2B located correctly at 16-bit, and what happens after quantisation (exploratory analysis):', '')
      p(bullets(fourState.map((r) => `${r.dataset}, ${r.format} (n = ${r.total}): box still on the defect ${r.kept}, box moved off ${r.moved}, defect missed ${r.missed}`)))
    }
    h4(c.contributionsHeading ?? 'What I did')
    p(bullets(c.contributions))
    h4(c.methodHeading)
    p(bullets(c.method))
    if (c.figure === 'proposed-pipeline') {
      out.push('', `Proposed stages, not implemented: ${proposedPipeline.map((x) => `${x.stage} (${x.text.toLowerCase()})`).join(' → ')}.`)
    }
    h4('Why it matters')
    p(c.relevance)
    h4('Limitations')
    p(bullets(c.limitations))
    if (c.next) {
      h4(c.next.heading)
      p(bullets(c.next.items))
    }
    if (c.reproducibility.length) {
      h4(c.statusKind === 'released' ? 'Reproducibility' : 'Credits')
      p(bullets(c.reproducibility))
    }
    if (c.links.length) {
      h4('Links')
      p(c.links.map((l) => item(l.label, l.url)).join('\n'))
    }
  }
  caseStudies.forEach(study)

  h2('Publications and academic outputs')
  publicationsData.forEach((pub, i) => {
    if (i) p('')
    p(`- ${citation(pub)}`)
    p(`  - Status: ${publicationStatus(pub)}.`)
    if (pub.note) p(`  - ${pub.note}`)
  })
  p('')
  p(item('All publications on Google Scholar', siteConfig.scholar))

  h2('Professional experience')
  experiencesData.forEach((job) => {
    h3(`${job.title}, ${job.location} (${job.date})`)
    p(job.description)
    if (job.highlights.length) {
      p('')
      p(bullets(job.highlights))
    }
  })

  h2('Education')
  educationData.forEach((edu) => {
    h3(`${edu.degree}, ${edu.school} (${edu.date})`)
    p(edu.description)
    if (edu.results.length) {
      p('')
      p('Selected results:')
      p('')
      p(bullets(edu.results.map((r) => `${r.subject}: ${r.grade}`)))
    }
  })

  h2('Skills')
  p(`Levels: production = ${skillLevel.production}; research = ${skillLevel.research}; learning = ${skillLevel.learning}.`)
  Object.entries(skillsData).forEach(([group, skills]) => {
    h3(group)
    p(bullets(skills.map((s) => `${s.name} (${s.level})`)))
  })

  h2('Selected commercial engineering')
  projectsData.forEach((proj) => {
    p(`- [${proj.title}](${proj.href}): ${proj.status}. ${proj.description} Stack: ${proj.tags.join(', ')}.`)
  })

  h2('Profiles and contact')
  p(
    [
      item('Website', `${site}/`),
      item('Research engineering CV (PDF)', `${site}/cv/research-engineering`, `latest version, also at ${site}${RESEARCH_CV_PATH}`),
      item('Software engineering CV (PDF)', `${site}/cv/software-engineering`, `latest version, also at ${site}${SOFTWARE_CV_PATH}`),
      item('Academic CV (PDF)', `${site}/cv`, `latest version, also at ${site}${CV_PATH}`),
      item('GitHub', siteConfig.github),
      item('LinkedIn', siteConfig.linkedin),
      item('Google Scholar', siteConfig.scholar),
      ...(siteConfig.orcid ? [item('ORCID', siteConfig.orcid)] : []),
      item('Email', `mailto:${siteConfig.email}`),
    ].join('\n')
  )
  p('')

  // Collapse the double blank lines that adjacent headings produce.
  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}
