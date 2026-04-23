import app from "./app";


const port:number|string=process.env.PORT||8081;

app.listen(port,()=>{
    console.log("server running....",port);
})