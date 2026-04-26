import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { Home } from './Home'

// @ts-ignore
import manifest from '__STATIC_CONTENT_MANIFEST'

const app = new Hono()

// Serve static assets from the public folder
app.get('/assets/*', serveStatic({ root: './', manifest }))
app.get('/css/*', serveStatic({ root: './', manifest }))

app.get('/', (c) => {
  return c.html(<Home />)
})

export default app
