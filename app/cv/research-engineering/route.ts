import { RESEARCH_CV_PATH } from '@/lib/data'

// Short, stable address for the research engineering CV. Temporary redirect, as in app/cv/route.ts.
// The Location is relative so it also works behind a proxy or in a container.
export function GET() {
  return new Response(null, { status: 307, headers: { Location: RESEARCH_CV_PATH } })
}
