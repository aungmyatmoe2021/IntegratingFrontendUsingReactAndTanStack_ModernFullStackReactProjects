import { app } from './app.js'
import dotenv from 'dotenv'
dotenv.config()

import { initDatabase } from './db/init.js'

try {
  await initDatabase()
  const PORT = process.env.PORT || 3000
  app.listen(PORT)
  console.info(`express server running on http://localhost:${PORT}`)
} catch (err) {
  console.error(`error connection to database:${err}`)
}
