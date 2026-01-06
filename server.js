const express = require('express')
const {connectDB, pool} = require('./config/db')

const app = express()
const port = 3000

const startServer = async () => {
  await connectDB()

  app.listen(port, () => {
    console.log(`Server running on port ${port}`)
  })
}

startServer()