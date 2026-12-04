/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 95]
  },
  async redirects() {
    // Consolidate ranking onto the custom domain: the old Vercel URL 301s to www.paulyaokudaya.com
    // (straight to www, one hop) so its existing backlinks and indexed pages transfer instead of competing as a duplicate.
    return [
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
