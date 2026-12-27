import { client } from "../../supabase.js";

export default async function Reassign_admin_tickets(req,res,next){
    const{ticket_id,staff_id,state,created}=req.body;
    const{data,error}=await client.schema("usecase_kemfri").from("tickets").update({staff_id:staff_id,ticket_state:state}).eq("ticket_id",ticket_id).eq("created",created).select();
    console.log(data)
    const{data:da1,error:er1}=await client.schema("usecase_kemfri").from("staff").update({state:true}).eq("staff_id",staff_id).select();
    console.log(da1)
    if(error||er1){
        console.log(error)
        console.log(er1)
        return res.status(500).json({message:"Could not update"})
    }
    next();
}

export async function Admin_fetch_ticket(req,res,next) {
      const{current_staff}=req.body;
     const{data,error}=await client.schema("usecase_kemfri").from("staff").select("staff_category").eq("staff_id",current_staff);
       if(error){
        console.log(error)
        return res.status(500).json({message:"Could fetch staff work"})
    }
     const fil=data.flatMap((v)=>Object.values(v))
    console.log(fil);
     const{data:da,error:er}=await client.schema("usecase_kemfri").from("tickets").select("ticket_id,created").in("ticket_type",fil).in("ticket_state",["pending"]).order("created",{ascending:true}).limit(1);
     if(er){
        return res.status(500).json({message:"No pending tickets"});
     }
     console.log(da);
     const v=da.flatMap((v)=>Object.values(v));
     console.log(v)
     if(v.length<=0){
        console.log(v)
          const da=await client.schema("usecase_kemfri").from("tickets").select("*",{count:"exact",head:true}).eq("staff_id",current_staff).in("ticket_state",["assigned","underway"]);
          console.log(da.error)
          console.log(da)
          if(da.count<=0){
            console.log("update to false")
         const{data:da,error:er}=await client.schema("usecase_kemfri").from("staff").update({state:false}).eq("staff_id",current_staff).select();
        if(er){
          return res.status(500).json({message:"Could not update current staff"});  
        } 
    }
        return res.status(200).json({message:"Current staff is free"});
     }
     req.ticket_data=v;
     next();
   
}
export  async function Admin_update_tickets(req,res) {
     const data=req?.ticket_data;
     const{current_staff}=req.body;
     console.log(current_staff);
     console.log(data)
    const{data:da,error:er}=await client.schema("usecase_kemfri").from("tickets").update({staff_id:current_staff,ticket_state:"assigned"}).eq("ticket_id",data?.[0]).eq("created",data?.[1])
     
      
    console.log(er); 
    console.log(da)
    return res.status(200).json({message:"fetched"})
}