import app from "./app"


const port:string=process.env.PORT as string;



app.listen(port,()=>{
    console.log("server running at ",port);
    
})