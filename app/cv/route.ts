import { CV_PATH } from '@/lib/data'

// Short, stable address for the CV: www.paulyaokudaya.com/cv.
// 307 (temporary) on purpose, so browsers and crawlers never cache the target
// and a swapped PDF is what people get straight after the next deploy.
// The Location is relative so it also works behind a proxy or in a container.
export function GET() {
  return new Response(null, { status: 307, headers: { Location: CV_PATH } })
}
