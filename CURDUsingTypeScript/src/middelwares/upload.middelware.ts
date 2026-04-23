import multer from "multer";
import { Request,Response } from "express";

const stroage=multer.diskStorage({
    filename:function(req:Request,file,cb){
        cb(null,file.originalname)
    },
    destination:function(req:Request,file,cb){
        cb(null,'uploads')
    }
})

const upload=multer({storage:stroage})

export default upload;