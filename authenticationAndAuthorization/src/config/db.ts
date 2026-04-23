import mysql from 'mysql2/promise'
import dotenv from 'dotenv'
dotenv.config()
const connection=mysql.createConnection({
    host:process.env.HOSTNAME||'',
    user:process.env.DBUSER||'',
    password:process.env.PASSWORD||'',
    database:process.env.DATABASE||''
})

export default connection;