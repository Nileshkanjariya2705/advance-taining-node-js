
import  express  from 'express';
import dotenv from 'dotenv'
import  viewRouter from './routers/view.routes'
import router from './routers/user.routes'

dotenv.config();
const app=express()
app.use(express.urlencoded({extended:true}))

app.set("view engine",'ejs')
app.set("views","/home/nilesh-kanjariya/Downloads/advance training/expenseTracker/src/views")

app.use("/",viewRouter)
app.use("/user",router)


export default app;