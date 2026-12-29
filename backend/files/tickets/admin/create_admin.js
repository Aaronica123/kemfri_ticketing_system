import { client } from "../../supabase.js"

export default async function Create_admin(req,res){
    const{staff_id,role,first_name,last_name,email,password}=req.body;
    const data=await client.auth.admin.createUser({email:email,password:password,
        user_metadata:{first_name:first_name,last_name,email:email,staff_id:staff_id,role:role},
        email_confirm:true

    })
    if(data.error){
        console.log(data)
        throw new Error(data.error.message)
    }
    return res.status(200).json({message:"Admin created"});
}