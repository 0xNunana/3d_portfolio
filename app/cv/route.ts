import { CV_PATH } from '@/lib/data'

// Short, stable address for the CV: www.paulyaokudaya.com/cv.
// 307 (temporary) on purpose, so browsers and crawlers never cache the target
// and a swapped PDF is what people get straight after the next deploy.
export function GET(request: Request) {
  return Response.redirect(new URL(CV_PATH, request.url), 307)
}
