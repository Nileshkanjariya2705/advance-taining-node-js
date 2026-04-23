import connection from '../db.js'

export  const getAllUser=async(req,res)=>{
        try {
                const [data]=await(await connection).query('select * from users')
                return data;
        } catch (error) {
                console.log("error",error);
                
        }
        
}

