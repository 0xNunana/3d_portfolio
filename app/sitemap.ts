import type { MetadataRoute } from 'next'
import { siteConfig, CV_PATH, CV_UPDATED } from '@/lib/data'

// lastModified is only given where a real modification date exists. The homepage has none
// (a build-time "now" would change on every deploy and teach search engines to ignore it),
// so it is omitted; the CV uses CV_UPDATED, which scripts/update-cv.sh sets when the PDF changes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${siteConfig.url}/me.jpg`],
    },
    {
      // Google indexes PDFs; the CV is a strong page for name searches.
      url: `${siteConfig.url}${CV_PATH}`,
      lastModified: CV_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]
}
