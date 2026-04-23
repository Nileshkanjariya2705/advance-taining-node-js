
import  express  from 'express';
import userRouter from './routes/user.router';
import authRoute from './routes/auth.router';
import  passport from './middlewares/passport'
import  cookieParser from 'cookie-parser';
import { Url } from 'url';
const app=express();

app.use(cookieParser())
app.use(passport.initialize())
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.set("view engine",'ejs')
app.set("views","/home/nilesh-kanjariya/Downloads/advance training/passport/src/views")

app.use("/user",passport.authenticate('jwt',{session:false}),userRouter);
app.use("/auth",authRoute);

export default app;