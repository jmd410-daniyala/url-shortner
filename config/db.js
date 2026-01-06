const dotenev = require('dotenv')
dotenev.config()
const { Pool } = require('pg')

const dbConfig = {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
}

const pool = new Pool(dbConfig)

const connectDB = async () => {
    try {
        await pool.query('SELECT 1')
        console.log('connected')
    } catch (err) {
        console.error(err)
    }
}

module.exports = {
    pool,
    connectDB
}
