// Structured data for the homepage and /research. Case-study pages add their own WebPage and breadcrumb nodes.
import { siteConfig, publicationsData } from '@/lib/data'
import { profile } from '@/lib/content'
import { researchStudies } from '@/lib/caseStudies'

export const personId = `${siteConfig.url}/#person`
export const websiteId = `${siteConfig.url}/#website`

const doiUrl = (doi: string) => `https://doi.org/${doi}`
const authorsOf = (pub: (typeof publicationsData)[number]) =>
  pub.authors.map((a) => (a === pub.self ? { '@id': personId } : { '@type': 'Person', name: a }))
const doiIdentifier = (doi: string) => ({ '@type': 'PropertyValue', propertyID: 'DOI', value: doi, url: doiUrl(doi) })

// Publications, built from publicationsData (each entry verified against its DOI record).
// A journal DOI identifies the article itself. The Zenodo DOI identifies a software release
// (code, analysis plans, run outputs) that contains the paper, so it becomes a SoftwareSourceCode
// node and the paper a ScholarlyArticle that is part of it, without claiming a DOI of its own.
export const publicationNodes = publicationsData.flatMap((pub): Record<string, unknown>[] => {
  if (pub.journal) {
    const j = pub.journal
    return [
      {
        '@type': 'ScholarlyArticle',
        '@id': doiUrl(pub.doi),
        name: pub.title,
        headline: pub.title,
        author: authorsOf(pub),
        datePublished: pub.datePublished,
        url: doiUrl(pub.doi),
        sameAs: doiUrl(pub.doi),
        identifier: doiIdentifier(pub.doi),
        creativeWorkStatus: 'Published (peer reviewed)',
        pageStart: j.pageStart,
        pageEnd: j.pageEnd,
        isPartOf: {
          '@type': 'PublicationIssue',
          issueNumber: j.issue,
          isPartOf: {
            '@type': 'PublicationVolume',
            volumeNumber: j.volume,
            isPartOf: { '@type': 'Periodical', name: j.name, issn: [...j.issn] },
          },
        },
      },
    ]
  }
  const r = pub.release!
  const releaseId = doiUrl(pub.doi)
  return [
    {
      '@type': 'SoftwareSourceCode',
      '@id': releaseId,
      name: `${pub.title} (code, analysis plans and run outputs)`,
      author: authorsOf(pub),
      datePublished: pub.datePublished,
      version: r.version,
      license: r.license,
      programmingLanguage: r.programmingLanguage,
      codeRepository: r.repoUrl,
      url: releaseId,
      identifier: doiIdentifier(pub.doi),
      publisher: { '@type': 'Organization', name: pub.venue },
      hasPart: { '@id': `${siteConfig.url}/#paper-${pub.doi.split('.').pop()}` },
    },
    {
      '@type': 'ScholarlyArticle',
      '@id': `${siteConfig.url}/#paper-${pub.doi.split('.').pop()}`,
      name: pub.title,
      headline: pub.title,
      author: authorsOf(pub),
      datePublished: pub.datePublished,
      url: r.paperUrl,
      creativeWorkStatus: 'Self-archived in a research release (not peer reviewed)',
      isPartOf: { '@id': releaseId },
    },
  ]
})

export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: siteConfig.name,
      givenName: 'Paul',
      additionalName: 'Yao',
      familyName: 'Kudaya',
      alternateName: ['Paul Kudaya', 'Yao Kudaya', '0xNunana'],
      url: siteConfig.url,
      image: `${siteConfig.url}/me.jpg`,
      jobTitle: 'Software Engineer',
      description: profile.positioning,
      email: `mailto:${siteConfig.email}`,
      nationality: { '@type': 'Country', name: 'Ghana' },
      // Each profile URL links the identities in search. ORCID is included only once siteConfig.orcid is set.
      sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.scholar, ...(siteConfig.orcid ? [siteConfig.orcid] : [])],
      ...(siteConfig.orcid
        ? { identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: siteConfig.orcid.replace('https://orcid.org/', ''), url: siteConfig.orcid } }
        : {}),
      worksFor: { '@type': 'Organization', name: 'BoxPower Inc.' },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Kwame Nkrumah University of Science and Technology',
      },
      // Completed degrees only.
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'BSc Agricultural Biotechnology',
        credentialCategory: 'degree',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Kwame Nkrumah University of Science and Technology' },
      },
      // MSc in progress, so a current affiliation rather than alumni.
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'University of East London',
      },
      knowsAbout: [
        'Computer Vision',
        'Research Engineering',
        'Software Engineering',
        'Trustworthy AI',
        'AI Model Evaluation',
        'Efficient Deep Learning',
        'Hardware-Aware Machine Learning',
        'Model Quantization',
        'Vision-Language Models',
        'Medical Image Classification',
        'Multimodal Large Language Models',
        'Edge AI',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: ['Paul Kudaya', 'paulyaokudaya.com'],
      description: siteConfig.description,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteConfig.url}/#profilepage`,
      url: siteConfig.url,
      name: `${siteConfig.name} | ${siteConfig.title}`,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      about: { '@id': personId },
      inLanguage: 'en',
    },
    ...publicationNodes,
  ],
}

export const researchJsonLd = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${siteConfig.url}/research`,
      url: `${siteConfig.url}/research`,
      name: 'Research',
      description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      author: { '@type': 'Person', '@id': personId, name: siteConfig.name, url: siteConfig.url },
      hasPart: researchStudies.map((s) => ({ '@type': 'WebPage', '@id': siteConfig.url + s.path, url: siteConfig.url + s.path, name: s.title })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: 'Research', item: `${siteConfig.url}/research` },
      ],
    },
  ],
})
