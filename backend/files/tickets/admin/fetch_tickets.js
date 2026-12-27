import { client } from "../../supabase.js";

export default async function Fetch_admin_tickets(req,res){
    console.log(req.body)
    const{index,filter}=req.body;
    var data=0
    console.log(filter[0])
    console.log(filter[1])
    var arr=filter.map(row => row.filter(s => s !== "").length);
     var arr1=filter.map(row => row.filter(s => s !== ""));
     console.log(arr1)
    if(arr[0]>0&&arr[1]>0){
       const da=await client.schema("usecase_kemfri").from("tickets").select("*",{count:"exact",head:true}).in("ticket_type",arr1[0]).in("ticket_state",arr1[1]).order("created",{ascending:false});
       data=da.count;
       console.log("1")
       
    }
    else if(arr[0]>0&&arr[1]<=0){
        const da= await client.schema("usecase_kemfri").from("tickets").select("*",{count:"exact",head:true}).in("ticket_type",arr1[0]).order("created",{ascending:false});
        data=da.count;
        console.log("2")
        

    } else if(arr[0]<=0&&arr[1]>0){
        const da= await client.schema("usecase_kemfri").from("tickets").select("*",{count:"exact",head:true}).in("ticket_state",arr1[1]).order("created",{ascending:false});
        data=da.count;
        console.log("3")
        // console.log(da.count);
        //  console.log(da.error);
          console.log(da.count);
    }
    else{
        const da= await client.schema("usecase_kemfri").from("tickets").select("*",{count:"exact",head:true}).order("created",{ascending:false});
        data=da.count;
        console.log("4")
        

    }
    
    const pages=Math.ceil(data/10);
    console.log(pages);
    console.log(data);
    var cur=0;
    var range=0;
    var offset=0;
    if(index>pages){
        range=(pages-1)*10;
        offset=pages*10
        cur=pages
    }
    else if(index<=1){
        range=0;
        offset=10;
        cur=1;

    }else{
        range=(index-1)*10;
        offset=index*10
        cur=index
    }
    console.log(range);
    console.log(offset)
    if(arr[0]>0&&arr[1]>0){
       const da=await client.schema("usecase_kemfri").from("tickets").select("ticket_id,ticket_type,description,ticket_state,urgency,team,branch,staff_id,user_id,created,resolved").in("ticket_type",arr1[0]).in("ticket_state",arr1[1]).range(range,offset).order("created",{ascending:false});
       data=da.data;
       console.log("1")
       console.log(data);
    }
    else if(arr[0]>0&&arr[1]<=0){
        const da= await client.schema("usecase_kemfri").from("tickets").select("ticket_id,ticket_type,description,ticket_state,urgency,team,branch,staff_id,user_id,created,resolved").in("ticket_type",arr1[0]).range(range,offset).order("created",{ascending:false});
        data=da.data;
        console.log("2")
        console.log(data);

    } else if(arr[0]<=0&&arr[1]>0){
        const da= await client.schema("usecase_kemfri").from("tickets").select("ticket_id,ticket_type,description,ticket_state,urgency,team,branch,staff_id,user_id,created,resolved").in("ticket_state",arr1[1]).range(range,offset).order("created",{ascending:false});
        data=da.data;
        console.log("3")
        // console.log(da.data);
        //  console.log(da.error);
          console.log(data);
    }
    else{
        const da= await client.schema("usecase_kemfri").from("tickets").select("ticket_id,ticket_type,description,ticket_state,urgency,team,branch,staff_id,user_id,created,resolved").range(range,offset).order("created",{ascending:false});
        data=da.data;
        console.log("4")
        console.log(data);
        

    }
    return res.status(200).json({message:"fetched",data:data,index:cur,pages:pages})
}