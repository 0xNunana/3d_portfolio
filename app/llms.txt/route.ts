import { buildLlmsTxt } from '@/lib/llms'

// /llms.txt (https://llmstxt.org/): a short Markdown index of the site for language models.
// Prerendered at build time from lib/data.ts and lib/content.ts; see lib/llms.ts.
export const dynamic = 'force-static'

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      // Keep this machine-facing copy out of search results (the homepage is the page to rank).
      // Crawlers may still fetch it: robots.txt allows it, and noindex only works if it can be fetched.
      'X-Robots-Tag': 'noindex',
    },
  })
}
