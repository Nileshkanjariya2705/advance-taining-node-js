import  express  from "express";
import dotenv from 'dotenv'
import doctorRouter from "./routes/user.routes";
import viewRouter from './routes/views.routes'
import path from 'path'
import { fileURLToPath } from "url";
dotenv.config()

// const __filename=fileURLToPath(import.meta.url)
// __dirname=path.dirname(__filename);



const app=express();
app.set("view engine","ejs")

app.set("views","/home/nilesh-kanjariya/Downloads/advance training/CURDUsingTypeScript/src/views")

app.use("/uploads",express.static("uploads"))
app.use("/uploads",express.static(path.join(__dirname,"../uploads")))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/doctor",doctorRouter)
app.use("/view",viewRouter)


export default app;
