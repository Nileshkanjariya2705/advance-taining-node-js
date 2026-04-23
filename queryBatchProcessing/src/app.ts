
import  express  from 'express';
import viewRouter from './routes/view.routes';
import userRouter from './routes/user.routes';

const app=express()
app.set("view engine","ejs")
app.set("views","/home/nilesh-kanjariya/Downloads/advance training/queryBatchProcessing/src/views")
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use("/",viewRouter)
app.use("/user",userRouter)



export default app;