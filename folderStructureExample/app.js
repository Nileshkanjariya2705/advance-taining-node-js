import express from "express";
import  dotenv  from "dotenv";
import  userRoutes from './routes/user.routes.js'
dotenv.config()

const app=express();
app.use(express.json())
const port=process.env.PORT;


app.use("/users",userRoutes)



app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
    
})