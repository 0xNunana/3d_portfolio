// Builds /llms.txt and /llms-full.txt (https://llmstxt.org/) from the same data the homepage renders,
// so the AI-facing summary can never drift from the public site. Served by app/llms.txt/route.ts and
// app/llms-full.txt/route.ts, which are prerendered at build time.
//
// Output must stay deterministic (no dates from the clock, stable ordering) and must only contain
// what the public site already shows. Validate with: npm run check:llms (see README).

import {
  siteConfig,
  CV_PATH,
  experiencesData,
  educationData,
  publicationsData,
  projectsData,
  legacyProjectsData,
  skillsData,
  type SkillLevel,
} from '@/lib/data'
import {
  profile,
  aboutParagraphs,
  researchInterests,
  researchIntro,
  dissertation,
  dermamnist,
  vlmResearch,
  summerSchool,
} from '@/lib/content'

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
    profile.summary,
  ].join('\n')

export function buildLlmsTxt(): string {
  const [vlmPub, vetPub] = [
    publicationsData.find((p) => p.doi === vlmResearch.doi)!,
    publicationsData.find((p) => p.peerReviewed)!,
  ]

  return [
    header(),
    '',
    `Research interests: ${researchInterests.join('; ')}.`,
    '',
    profile.availability,
    '',
    'Status labels below are deliberate: "in progress" means no results are reported yet, and "not peer reviewed" marks a self-archived preprint.',
    '',
    '## Research',
    '',
    item(
      `MSc dissertation: ${dissertation.title}`,
      page('#research'),
      dissertation.short
    ),
    item(
      `${vlmResearch.title}: ${vlmResearch.subtitle}`,
      doiUrl(vlmResearch.doi),
      vlmResearch.short
    ),
    item('Quantised VLM grounding: code, paper and run outputs', vlmResearch.repoUrl, 'Reproducible code, the paper PDF and raw run outputs for the study above.'),
    item(
      `${dermamnist.title} (team project)`,
      dermamnist.repoUrl,
      dermamnist.short
    ),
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
    item(
      'Professional experience',
      page('#experience'),
      experiencesData.map((e) => `${e.title}, ${e.location.split(' · ')[0]} (${e.date})`).join('; ') + '.'
    ),
    item('DermaMNIST classifier web app', dermamnist.demoUrl, 'Live demo: FastAPI + PyTorch inference service with a Next.js frontend. Educational only, not clinically validated.'),
    item('Selected engineering projects', page('#engineering'), `Shipped client products: ${projectsData.filter((p) => p.category === 'Web').map((p) => p.title).join(', ')}.`),
    item('Skills', page('#skills'), 'Skills grouped by evidence level: production, research or still learning.'),
    '',
    '## Education',
    '',
    item(
      'Education',
      page('#education'),
      educationData.map((e) => `${e.degree}, ${e.school} (${e.date})`).join('; ') + '.'
    ),
    item('Academic CV (PDF)', `${site}/cv`, 'Current CV; this short address always points to the latest version.'),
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
  p(`**Looking for:** ${profile.availability}`)

  h2('Research')
  p(researchIntro)

  h3(`${dissertation.title} (MSc dissertation, in progress)`)
  p(`*${dissertation.subtitle}*`)
  p('')
  p(`**Research question:** ${dissertation.question}`)
  h4('What is measured')
  p(bullets(dissertation.measures.map(([k, v]) => `**${k}:** ${v}`)))
  h4('Study design')
  p(bullets(dissertation.design))
  h4('Status')
  p(dissertation.statusNote)

  h3(`${vlmResearch.title} (independent research, released December 2026)`)
  p(`*${vlmResearch.subtitle}*`)
  p('')
  p(`**Research question:** ${vlmResearch.question}`)
  h4('Approach')
  p(bullets(vlmResearch.approach))
  h4('Findings')
  p(bullets(vlmResearch.findings))
  p('')
  p(`**Caveats:** ${vlmResearch.caveat}`)
  h4('Links')
  p(
    [
      item('Paper (PDF)', vlmResearch.paperUrl),
      item('Code and run outputs', vlmResearch.repoUrl),
      item('Zenodo archive (DOI)', doiUrl(vlmResearch.doi)),
    ].join('\n')
  )

  h3(`${dermamnist.title} (completed team research project)`)
  p(`*${dermamnist.subtitle}*`)
  p('')
  p(dermamnist.summary)
  p('')
  p(`**Research question:** ${dermamnist.question}`)
  h4('Method')
  p(bullets(dermamnist.method))
  h4('My contribution')
  p(dermamnist.contribution)
  h4('Key finding')
  p(dermamnist.keyFinding)
  p('')
  p(dermamnist.keyFindingNote)
  h4('Limitations')
  p(bullets(dermamnist.limitations))
  p('')
  p(dermamnist.team)
  h4('Links')
  p([item('Live demo', dermamnist.demoUrl), item('GitHub repository', dermamnist.repoUrl)].join('\n'))

  h3(`${summerSchool.title} – ${summerSchool.theme}`)
  p(`*${summerSchool.meta} · ${summerSchool.credits}*`)
  p('')
  p(summerSchool.text)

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

  h2('Engineering projects')
  projectsData.forEach((proj) => {
    // Only links the website itself shows; githubUrl is not rendered on the site (some repos are private).
    p(`- [${proj.title}](${proj.href}): ${proj.status}. ${proj.description} Stack: ${proj.tags.join(', ')}.`)
  })
  h3('Earlier learning projects')
  p(bullets(legacyProjectsData.map((proj) => `${proj.title}: ${proj.description} (${proj.tags.join(', ')})`)))

  h2('Profiles and contact')
  p(
    [
      item('Website', `${site}/`),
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
