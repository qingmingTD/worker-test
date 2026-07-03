import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Env = {
  API_HOST: string
}

const app = new Hono<{ Bindings: Env }>()

app.use('*', cors())

app.get('/hono', () => new Response('Hello, hono World!'))

app.get('/api/hello', () => new Response('Hello, api hello!'))

app.get('/env', (c) => {
  return c.text(`API_HOST = ${c.env.API_HOST}`)
})

export default {
  fetch: app.fetch,
  async scheduled(controller: ScheduledController, env: any,  ctx: ExecutionContext) {
    // 定时执行
    console.log('Scheduled function executed at', new Date().toISOString())
  }
}
