import type { MetadataRoute } from 'next'
import { siteConfig, CV_PATH, CV_UPDATED, RESEARCH_CV_PATH, RESEARCH_CV_UPDATED, SOFTWARE_CV_PATH, SOFTWARE_CV_UPDATED } from '@/lib/data'
import { caseStudies } from '@/lib/caseStudies'

// lastModified is only given where a real modification date exists. The pages have none
// (a build-time "now" would change on every deploy and teach search engines to ignore it),
// so it is omitted; the CVs use their *_UPDATED dates in lib/data.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${siteConfig.url}/me.jpg`],
    },
    ...['/research', ...caseStudies.map((s) => s.path)].map((path) => ({
      url: siteConfig.url + path,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      // Google indexes PDFs; the CV is a strong page for name searches.
      url: `${siteConfig.url}${CV_PATH}`,
      lastModified: CV_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}${RESEARCH_CV_PATH}`,
      lastModified: RESEARCH_CV_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}${SOFTWARE_CV_PATH}`,
      lastModified: SOFTWARE_CV_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]
}
