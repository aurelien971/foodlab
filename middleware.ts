export function middleware() {
  return new Response('404', {
    status: 404,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  })
}

export const config = {
  matcher: '/:path*',
}
