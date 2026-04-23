import  bcript ,{hash} from 'bcrypt';

const round:string=process.env.ROUND||'12';
export const encode=async(plainPassword:string)=>{
           try {
            // const solt=await bcript.genSalt(parseInt(round as string))
            const hash:any=await bcript.hash(plainPassword,parseInt(round as string))
            return hash;
           } catch (error) {
            console.log("error during encoding passowrd",error);
            
           }
}

export const compare=async(plainPassword:string,dbPassword:string)=>{
    try {
        return bcript.compare(plainPassword,dbPassword);
    } catch (error) {
            console.log("error during matching passowrd",error);
        
    }
}