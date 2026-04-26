import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { Home } from './Home'

// @ts-ignore
import manifest from '__STATIC_CONTENT_MANIFEST'

const app = new Hono()

app.use('*', async (c, next) => {
  await next()
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
  c.header('X-Frame-Options', 'DENY')
  c.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
  c.header(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests"
  )
})

// Serve static assets from the public folder
app.get('/assets/*', serveStatic({ root: './', manifest }))
app.get('/css/*', serveStatic({ root: './', manifest }))

app.get('/', (c) => {
  return c.html(<Home />)
})

export default app
