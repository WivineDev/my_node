import dotenv from 'dotenv'
dotenv.config();

import mysql from 'mysql';


const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((err)=>{
    if(err){
        console.log('Error connecting to database',err);
    } else{
        console.log("my sql connected");
    }
});
export default connection;

