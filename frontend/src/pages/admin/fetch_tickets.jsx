import { connect } from "@/axios/axios"
import { Badge, Button, Table, Text, TextField } from "@radix-ui/themes"
import { useEffect, useState } from "react"
import Reassign_admin_tickets from "./reassign_tickets"

export default function Fetch_admin_tickets(){
    const [act1,setact1]=useState({active:false})
     const [act2,setact2]=useState({active:false})
     const[st,setst]=useState(false);
     const [dis,setdis]=useState([])
     const [values,setvalues]=useState({index:0,pages:0})
    const[type,settype]=useState({software:"",hardware:"",networking:""})
    const[state,setstate]=useState({resolved:"",pending:"",assigned:"",escalated:"",underway:""})
    const type_change=(e)=>{
        
        console.log(e);
        if(type[e]==""){
            console.log(1)
            settype((data)=>({
                ...data,
                [e]:e
            }))
        }else{
            console.log(2)
             settype((data)=>({
                ...data,
                [e]:""
            }))
        }
        console.log(type)

    } 
    const state_change=(e)=>{
       console.log(e);
        if(state[e]==""){
            console.log(1)
            setstate((data)=>({
                ...data,
                [e]:e
            }))
        }else{
            console.log(2)
             setstate((data)=>({
                ...data,
                [e]:""
            }))
        }
        console.log(state)
    }
    const fetch=async()=>{
        const type1=Object.values(type);
        const state1=Object.values(state);
        const data=await connect.post("admin_fetch",{
            index:values.index,
            filter:[type1,state1]
        })
        if(data.status==200){
            alert("fetched");
            const fetched=data.data.data.map((v)=>Object.values(v));
            setdis(fetched);
            setvalues({index:data.data.index,pages:data.data.pages})
        }
    }
    const rend=()=>{
       setst(!st);
    }
    useEffect(()=>{
        fetch();
    },[])
    return(
        <>

        <div style={{display:"flex",flexDirection:"row"}}>
            <button type="button" style={{display:"flex",flexDirection:"row",width:"fit-content",height:"fit-content"}} onClick={rend}>
                Click
            </button>
         
         {st&&
        
            <Reassign_admin_tickets click={()=>setst(false)}/>
           }
            
        <div style={{display:"flex",flexDirection:"row",width:"fit-content",height:"fit-content",gap:"10px"}}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content",zIndex:1, background:"#FFFFFF"}}>
                    <Badge size={"2"} variant="classic" highContrast style={{display:"flex",width:"fit-content",height:"fit-content"}}  onClick={()=>{setact1({active:!act1.active})}}
                        >Category</Badge>
                </div>
                <div style={{
    display:"grid",
    gridTemplateColumns:act1.active?"1fr":"0fr",
    transition:"grid-template-columns 300ms ease-in-out"
}}>
                 <div style={{overflow:"hidden"}}>
                <div style={{display:"flex",flexDirection:"row",
                zIndex:0,
                    width:"fit-content",
                    transform:act1.active?"translateX(0)":"translateX(-100%)",         
            flexGrow:"none",transition: "transform 300ms ease-in-out",
            gap:"10px"
                }}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="button" style={{color:type.hardware?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center", border:act1.active?"dashed 1px black":"none",padding:"3px",background:type.hardware&&act1.active?"#2362DF":"none"}} onClick={()=>type_change("hardware")}>Hardware</Badge>
                    
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge"  style={{color:type.software?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center", border:act1.active?"dashed 1px black":"none",padding:"3px",background:type.software&&act1.active?"#2362DF":"none"}} onClick={()=>type_change("software")}>Software</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge" style={{color:type.networking?"#FFFFFF":"#62758D",borderRadius:"5px",
                        cursor:"pointer",width:"100px",justifyContent:"center",
                        border:act1.active?"dashed 1px black":"none"
                        ,padding:"3px",background:type.networking&&act1.active?"#2362DF":"none"}} onClick={()=>type_change("networking")}>Networking</Badge>
                </div>
                </div>
                
                </div>
                </div>
                </div>
                
                <div style={{overflow:"hidden"}}>
                <div style={{display:"flex",flexDirection:"row",width:"fit-content",height:"fit-content",gap:"10px"}}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content",zIndex:1, background:"#FFFFFF"}}>
                    <Badge size={"2"} color="green" variant="classic" highContrast style={{display:"flex",width:"fit-content",height:"fit-content"}}  onClick={()=>{setact2({active:!act2.active})}}
                        >Urgency</Badge>
                </div>
                 <div style={{
    display:"grid",
    gridTemplateColumns:act2.active?"1fr":"0fr",
    transition:"grid-template-columns 300ms ease-in-out"
}}>
                <div style={{display:"flex",flexDirection:"row",
                zIndex:0,
                    width:"fit-content",
                    transform:act2.active?"translateX(0)":"translateX(-100%)",         
            flexGrow:"none",transition: "transform 300ms ease-in-out",
            gap:"10px"
                }}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="button" style={{color:state.assigned?"#FFFFFF":"#62758D",borderRadius:"5px"
                     ,cursor:"pointer",width:"100px",justifyContent:"center", 
                        border:act2.active?"dashed 1px black":"none",padding:"3px",
                        background:state.assigned&&act2.active?"#2362DF":"none"}} onClick={()=>state_change("assigned")}>Assigned</Badge>
                    
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge"  style={{color:state.escalated?"#FFFFFF":"#62758D",
                        borderRadius:"5px",cursor:"pointer",width:"100px",
                        justifyContent:"center", border:act2.active?"dashed 1px black":"none",
                        padding:"3px",background:state.escalated&&act2.active?"#2362DF":"none"}} onClick={()=>state_change("escalated")}>Escalated</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge" style={{color:state.pending?"#FFFFFF":"#62758D",borderRadius:"5px",
                        cursor:"pointer",width:"100px",justifyContent:"center",
                        border:act2.active?"dashed 1px black":"none"
                        ,padding:"3px",background:state.pending&&act2.active?"#2362DF":"none"}} onClick={()=>state_change("pending")}>Pending</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge" style={{color:state.resolved?"#FFFFFF":"#62758D",borderRadius:"5px",
                        cursor:"pointer",width:"100px",justifyContent:"center",
                        border:act2.active?"dashed 1px black":"none"
                        ,padding:"3px",background:state.resolved&&act2.active?"#2362DF":"none"}} onClick={()=>state_change("resolved")}>Resolved</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge" style={{color:state.underway?"#FFFFFF":"#62758D",borderRadius:"5px",
                        cursor:"pointer",width:"100px",justifyContent:"center",
                        border:act2.active?"dashed 1px black":"none"
                        ,padding:"3px",background:state.underway&&act2.active?"#2362DF":"none"}} onClick={()=>state_change("underway")}>Underway</Badge>
                </div>
                </div>
                
                
                </div>
                </div>
                </div>
                </div>
        {/* <p onClick={()=>{setact1({active:!act1.active})}}>Type</p>
        <div style={{
            display:"flex",flexDirection:'row',
            width:"fit-content",
            transform:act1.active?"translateX(0)":"translateX(-100%)",
        background:"#03103B 90%",flexGrow:"none",transition: "transform 300ms ease-in-out"
        }}> 
        <Text onClick={()=>type_change("hardware")}
        >James</Text>
        <p>Volume 2</p>
        </div> */}
      <div style={{
    height:"100%",width:"100%",display:"flex",flexDirection:"column",overflow:"hidden",
    background:"#FFFFFF",border:"1px solid #D9E5F3",borderRadius:"10px"}}>

    <Table.Root style={{flex:1,minHeight:0,display:"flex",flexDirection:"column"
        

    }}>
                {/* <Table.Root style={{
                    position:"relative",height:"100%",display:"flex",width:"100%",
                    flexDirection:"column",overflow:"hidden"
                    ,background:"#FFFFFF",border:"1px solid #D9E5F3",borderRadius:"10px"}}>
                     */}
                        <Table.Row style={{width:"100%",background:"#F5F8FC"}}>
                              <Table.Cell>
                             </Table.Cell>
                            <Table.Cell >
                                <Text weight={"medium"} style={{fontFamily:"Inter",color:"#62758D"}}>Ticket ID</Text>
                            </Table.Cell>

                             <Table.Cell>
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Category</Text>
                            </Table.Cell>
                                
                             {/* <Table.Cell >
                                <Text weight={"medium"} style={{color:"#0e4282"}}>ID</Text>
                            </Table.Cell>   */}
                             <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Desciption</Text>
                            </Table.Cell>   
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>State</Text>
                            </Table.Cell> 
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Urgency</Text>
                            </Table.Cell> 
                                                        <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Team</Text>
                            </Table.Cell> 
                                                        <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Branch</Text>
                            </Table.Cell> 
                                                        <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Staff Id</Text>
                            </Table.Cell> 
                                                        <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>User Id</Text>
                            </Table.Cell> 
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Created</Text>
                            </Table.Cell> 
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Resolved</Text>
                            </Table.Cell> 
                            
                        </Table.Row>
                  
                    <Table.Body 
                    style={{
    position: "relative",       // anchor for the absolute footer
    flex: 1,
    overflowY: "auto",
    minHeight: 0,
    paddingBottom: "40px",      // reserve space for the pinned footer
  }}>
                        {dis.map((item,index)=>(
                            
                            
                            <Table.Row  key={index} className="row">
                                <Table.Cell>
                                     <Text weight={"medium"} size={"2"} style={{color:"#62758D",fontFamily:"Inter"}}>
                                    {index+1}
                                    </Text>
                                </Table.Cell>
                                <Table.Cell>
                             <Text weight={"bold"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[0]}      
                                    </Text>
                            </Table.Cell>
                            
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[1]}      
                                    </Text>
                            </Table.Cell>

                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {String(item?.[2]).slice(0,50)}...      
                                    </Text>
                            </Table.Cell>
                            
                                <Table.Cell>
                                 <Badge color={item?.[3]=="assigned"?"yellow":item?.[3]=="pending"?"red":"green"}>{item?.[3]}</Badge>

                                    
                                 </Table.Cell>   
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[4]}      
                                    </Text>
                            </Table.Cell>
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[5]}      
                                    </Text>
                            </Table.Cell>
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[6]}      
                                    </Text>
                            </Table.Cell>
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[7]}      
                                    </Text>
                            </Table.Cell>
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[8]}      
                                    </Text>
                            </Table.Cell>
                            <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {new Date(item?.[9]).toLocaleDateString("us",{dateStyle:"full"})}      
                                    </Text>
                            </Table.Cell>
                             <Table.Cell>
                             <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {item?.[10]==null||item?.[10]==""?"not resolved":new Date(item?.[10]).toLocaleDateString("us",{dateStyle:"full"})}      
                                    </Text>
                            </Table.Cell>
                            <Table.Cell >
                             <button type="button" onClick={rend}>
                             Actions</button>
                            </Table.Cell>
                            
                             </Table.Row>
                             ))}
                        
                        </Table.Body>
                    

                </Table.Root>
                <div style={{padding:"12px",borderTop:"1px solid #D9E5F3",background:"#FFFFFF"}}>
        <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
{values.index} of {values.pages} page
        </Text>
    </div>
            </div>
        
        </>
    )
}

//return (
//         <>
//         {/* <Button onClick={ft}>Click</Button> */}
//         <div style={{width:"100%",height:"100%",display:"flex",
//             flexDirection:"column",justifyContent:"left",gap:"10px",marginLeft:"25px"
//         }}>
//             {/* <div><Main_Text>{total}</Main_Text></div> */}
//             <div style={{display:"flex",flexDirection:"column",gap:"2px",
//                 justifyContent:"left",width:"100%",height:"fit-content"
//             }}>
//                 <Heading weight={"bold"} style={{fontSize:"20px",fontFamily:"sans-serif"}} color="black">My Tickets</Heading>
//                 <Text weight={"light"} style={{fontSize:"18px",fontFamily:"sans-serif",color:"#6B7280"}}>Track status</Text>
           
//             </div>
//             <div style={{display:"flex",flexDirection:"column",flexWrap:"nowrap",
//                 width:"100%",height:"fit-content",gap:"15px"
//             }}>
//                 <div style={{display:"flex",width:min?"100%":"50%",flex:1,height:"fit-content",gap:"5px"}}>
//                     {/* <TextField.Root></TextField.Root> */}
                   
//                     <TextField.Root
//                     size={"3"}
//                     style={{width:"100%",color:"black"}}
//                     placeholder={"Search Tickets..."} name={"ticket_id"} value={input.ticket_id} onChange={change}>
//                     </TextField.Root>
//                     <Button variant="classic" highContrast color="blue" style={{cursor:"pointer"}} onClick={filter}><Search></Search></Button>
//                 </div>
//                 <div style={{display:"flex",flexDirection:"row",width:"100%",height:"fit-content",gap:"10px"}}>
//                 <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
//                     <Button type="button" size={"2"} variant="classic" highContrast style={{width:"100%"}} onClick={()=>{fetch_tickets(null)}}>Fetch</Button>
//                 </div>
//                 <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
//                      <Badge type="button" style={{color:fil.pending?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.pending?"#2362DF":"none"}} onClick={()=>{monitor("pending")}}>Pending</Badge>
                    
//                 </div>
//                 <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
//                      <Badge type="Badge"  style={{color:fil.assigned?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.assigned?"#2362DF":"none"}} onClick={()=>{monitor("assigned")}}>Assigned</Badge>
//                 </div>
//                 <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
//                      <Badge type="Badge" style={{color:fil.underway?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.underway?"#2362DF":"none"}} onClick={()=>{monitor("underway")}}>Underway</Badge>
//                 </div>
//                 <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
//                      <Badge type="Badge"  style={{color:fil.resolved?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.resolved?"#2362DF":"none"}} onClick={()=>{monitor("resolved")}}>Resolved</Badge>
//                 </div>
                
//                 </div>
//             </div>
//             <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%"}}>
//                 <Table.Root style={{position:"relative",height:"100%",display:"flex",width:"100%",background:"#FFFFFF",border:"1px solid #D9E5F3",borderRadius:"10px"}}>
                    
//                         <Table.Row style={{width:"100%",background:"#F5F8FC"}}>
//                             <Table.Cell >
//                                 <Text weight={"medium"} style={{fontFamily:"Inter",color:"#62758D"}}>Ticket ID</Text>
//                                 </Table.Cell>

//                              <Table.Cell>
//                                 <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Category</Text>
//                             </Table.Cell>
                                
//                              {/* <Table.Cell >
//                                 <Text weight={"medium"} style={{color:"#0e4282"}}>ID</Text>
//                             </Table.Cell>   */}
//                              <Table.Cell >
//                                 <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Status</Text>
//                             </Table.Cell>   
//                             <Table.Cell >
//                                 <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Team</Text>
//                             </Table.Cell> 
//                             <Table.Cell >
//                                 <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Date Created</Text>
//                             </Table.Cell> 
//                         </Table.Row>
                  
//                     <Table.Body >
//                         {myfetch.map((item,index)=>(
                            
                            
//                             <Table.Row  key={index} className="row">
//                             {item.map((value,ind)=>(
//                                 ind!=2?
//                                 <Table.Cell  key={ind}>
//                                     {ind==3?<Badge color={value=="assigned"?"yellow":value=="pending"?"red":"green"}>{value}</Badge>:ind==5?<Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>{new Date(value).toLocaleDateString('en-US',{day:"numeric",month:"short",year:"numeric"})}</Text>
//                                     :
//                                     ind==0?
//                                     <Text weight={"medium"} size={"2"} style={{color:"#62758D",fontFamily:"Inter"}}>
//                                     {value}
//                                     </Text>:
//                                     <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
//                                     {value}
//                                     </Text>
//                                     }
//                                 </Table.Cell>
//                                 :""
                                
//                             ))}
//                              </Table.Row>
//                              ))}
//                         <Table.Row style={{position:"absolute"}}></Table.Row>
                        
//                         </Table.Body>
                    

//                 </Table.Root>
//             </div>
//         </div>
//         </>
//     )