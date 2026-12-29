import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudyPage from '@/components/CaseStudyPage'
import { caseStudies } from '@/lib/caseStudies'
import { siteConfig } from '@/lib/data'

// Open Graph fields are replaced, not merged, by child routes, so the shared image is named again here.
export const pageMetadata = (path: string, heading: string, description: string): Metadata => {
  const title = `${heading} | ${siteConfig.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'article', locale: 'en_GB', url: path, title, description, siteName: siteConfig.name, images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  }
}

type Props = { params: Promise<{ slug: string }> }

// Shared by app/research/[slug] and app/engineering/[slug].
export function caseStudyRoute(section: 'research' | 'engineering') {
  const find = async (params: Props['params']) => {
    const { slug } = await params
    return caseStudies.find((s) => s.path === `/${section}/${slug}`)
  }
  return {
    generateStaticParams: () =>
      caseStudies.filter((s) => s.path.startsWith(`/${section}/`)).map((s) => ({ slug: s.path.split('/')[2] })),
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const study = await find(params)
      return study ? pageMetadata(study.path, study.metaTitle, study.metaDescription) : {}
    },
    Page: async ({ params }: Props) => {
      const study = await find(params)
      if (!study) notFound()
      return <CaseStudyPage study={study} />
    },
  }
}
