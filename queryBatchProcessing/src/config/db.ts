import mysql2 from 'mysql2/promise'
export const connection= mysql2.createConnection({
        host:'localhost',
        user:'nilesh',
        password:'root',
        database:'advanceTraining'
})