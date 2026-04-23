import mysql  from 'mysql2/promise';

const  connection =  mysql.createConnection({
    host:"localhost",
    user:'nilesh',
    password:'root',
    database:'test'
})

export default connection;
