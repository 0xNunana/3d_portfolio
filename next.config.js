/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 95]
  },
  async headers() {
    // The CV keeps one file name across updates (scripts/update-cv.sh), so it must always be revalidated.
    // Keep these sources in step with CV_PATH, RESEARCH_CV_PATH and SOFTWARE_CV_PATH in lib/data.ts.
    return [
      {
        source: '/Paul_Yao_Kudaya-Research-Engineering-CV.pdf',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Content-Disposition', value: 'inline; filename="Paul_Yao_Kudaya-Research-Engineering-CV.pdf"' },
        ],
      },
      {
        source: '/Paul_Yao_Kudaya-Software-Engineer-CV.pdf',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Content-Disposition', value: 'inline; filename="Paul_Yao_Kudaya-Software-Engineer-CV.pdf"' },
        ],
      },
      {
        source: '/Paul_Yao_Kudaya-Academic-CV.pdf',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Content-Disposition', value: 'inline; filename="Paul_Yao_Kudaya-Academic-CV.pdf"' },
        ],
      },
    ]
  },
  async redirects() {
    // Consolidate ranking onto the custom domain: the old Vercel URL 301s to www.paulyaokudaya.com
    // (straight to www, one hop) so its existing backlinks and indexed pages transfer instead of competing as a duplicate.
    return [
      // Breadcrumb parent of the engineering case studies; the list itself is a homepage section.
      { source: '/engineering', destination: '/#engineering', permanent: false },
      // CV files from earlier versions of the site: send old links to the current CV.
      { source: '/CV.pdf', destination: '/cv', permanent: true },
      { source: '/PAUL%20YAO%20KUDAYA-august-cv.pdf', destination: '/cv', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: '0xnunana.vercel.app' }],
        destination: 'https://www.paulyaokudaya.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
