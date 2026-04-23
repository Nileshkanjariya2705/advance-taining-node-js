import express from 'express'
import dotenv from 'dotenv'
import viewRouter from './routers/view.routes'
import bcript from 'bcrypt'
import userRouter from './routers/user.router';
import authRoute from './routers/auth.routes';
import { authenticate } from './middlewares/auth.middleware';
import { ckeckRole } from './middlewares/auth.middleware';
import cookieParser from 'cookie-parser'
import session from 'express-session'
import passport from './utiles/passport';
import adminRouter from './controllers/admin.controller';



dotenv.config();

const app=express()
app.use(session({
  secret: 'nilesh', // Use a strong random string
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set to true if using HTTPS
}));
app.set("view engine","ejs")
app.set("views","/home/nilesh-kanjariya/Downloads/advance training/authenticationAndAuthorization/src/views")

app.use(passport.initialize())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
// app.use(session())

app.use('/',viewRouter)
app.use('/user',authenticate,userRouter)
app.use("/auth",authRoute)
app.use("/admin",authenticate,ckeckRole,adminRouter)



export default app;

