import type { MetadataRoute } from 'next'
import { siteConfig, CV_PATH, CV_UPDATED } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${siteConfig.url}/me.jpg`],
    },
    {
      // Google indexes PDFs; the CV is a strong page for name searches.
      url: `${siteConfig.url}${CV_PATH}`,
      lastModified: new Date(CV_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]
}
