import express,{type Request,type Response}  from 'express'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import path from 'path'
import multer,{type StorageEngine} from 'multer'
import fs from 'fs/promises'

const storage:StorageEngine=multer.diskStorage({
    filename:function(req,file,cb){
        cb(null,file.originalname)
    },
    destination:function(req,file,cb){
        cb(null,'uploads')
    }
})

const upload=multer({storage:storage})

const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)


dotenv.config();


interface IFile{
    filedname:string,
    originalname:string,
    minetype:string,
    destination:string,
    filename:string,
    path:string,
    size:number,
}

const app=express()
app.set("view engine","ejs");
app.set("views",path.join(__dirname,'views'))
app.use(express.json());
const port=process.env.PORT;




app.get("/userForm",(req:Request,res:Response)=>{
    console.log("-----------------render userForm-----------------------");
    
    res.render("form")
})

app.post("/postFormData",upload.single('file'),async(req:Request,res:Response)=>{
    console.log("-----------------submit userForm data-----------------------");

    const fileINFO=req.file;
    const data:{number:number,boolean:boolean,fileName:string,array:string[]}=req.body;
    console.log(data);
    
    
    const fileName:string=data.fileName
     const filePath:string|undefined=fileINFO?.path

     const timestamp:string=new Date().toLocaleString('en-US',{timeZone:'Asia/kolkata'})

    try {
        await fs.appendFile('data.csv',`${fileName},${filePath},${timestamp}\n`);

        console.log("---------------------data add success fully---------------");
        res.redirect("/viewFiles")
    } catch (error) {
        console.log("error during add data to csv file",error);
        
    }
    
})

app.get("/viewFiles",async(req:Request,res:Response)=>{
    try {
        const fileData:string=await fs.readFile('data.csv','utf8');
        const fileDataArray:string[]=fileData.split('\n')
        res.render('viewFiles',{fileDataArray})
    } catch (error) {
        console.log("error during reading data.csv file",error);
        
    }
})

app.get("/deleteFile",async(req:Request,res:Response)=>{
    console.log("-------------delete opration start-------------------");
    const id:any=req.query.id
    console.log(id);

      try {
        const fileData:string=await fs.readFile('data.csv','utf8');
        const fileDataArray:string[]=fileData.split('\n')
        await fs.writeFile('data.csv','');
        const length:number=fileDataArray.length;

        for(let i:number=0; i<length; i++){
            if(i!=id){

                await fs.appendFile('data.csv',`${fileDataArray[i]}\n`)
            }
        }
        res.redirect('/viewFiles');
    } catch (error) {
        console.log("error during reading data.csv file",error);
        
    }
    
})



app.get("/updateData",(req:Request,res:Response)=>{
    const fileName:string=req.query.name as string;
    const id:number|any =req.query.id ;
    res.render("updateData",{fileName:fileName,id:id})
})


app.post("/updateFile/:id",upload.single('file'),async(req:Request,res:Response)=>{
    console.log("------------------update oparation start----------------");
    
    const fileInfo:any=req.file ;
    const id:any=req.params.id;
    const bodyData=req.body;
    console.log(bodyData);
    
    try {
         const fileData=await fs.readFile('data.csv','utf8');
               
        const fileDataArray=fileData.split('\n')
        const length=fileDataArray.length;
        const newArray=new Array();

        for(let i=0; i<length; i++){
            if(id!=i){
               newArray.push(fileDataArray[i])
            }else{
                newArray.push(`${bodyData.fileName},${fileInfo.path}\n`)
            }
        }
        await  fs.writeFile('data.csv','');

        newArray.forEach(async ele=>{
            await fs.appendFile('data.csv',`${ele}\n`)
        })
        
        res.redirect('/viewFiles')
    } catch (error) {
        console.log("error during updating file:",error);
        
    }
})

app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
    
});