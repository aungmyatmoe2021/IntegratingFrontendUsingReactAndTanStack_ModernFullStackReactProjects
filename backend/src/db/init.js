import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

// create function for initial Database to get connection and connect via mongoose
export function initDatabase() {
  const DATABASE_URL = process.env.DATABASE_URL

  mongoose.connection.on('open', () => {
    console.log('successfully connected to database', DATABASE_URL)
  })

  mongoose.connect(DATABASE_URL)
}
