import   mysql  from 'mysql2/promise';
import dotenv from 'dotenv'
dotenv.config()

const connection = mysql.createConnection({
    host:process.env.HOST ||'localhost',
    user:process.env.DBUSER ||'nilesh',
    password:process.env.PASSWORD||'root',
    database: process.env.DATABASE ||'test'
})
export default connection;