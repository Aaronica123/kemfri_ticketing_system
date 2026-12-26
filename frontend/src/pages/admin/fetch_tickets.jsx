import { Badge, Button, Text, TextField } from "@radix-ui/themes"
import { useState } from "react"

export default function Fetch_admin_tickets(){
    const [act1,setact1]=useState({active:false})
     const [act2,setact2]=useState({active:false})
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
        const{name,value}=e.target;
        setstate((data)=>(
            {
                ...data,
                [name]:value
            }
        ))
    }
    return(
        <>
        <div style={{display:"flex",flexDirection:"row",width:"100%",height:"fit-content",gap:"10px"}}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content",zIndex:1, background:"#FFFFFF"}}>
                    <Badge size={"2"} variant="classic" highContrast style={{display:"flex",width:"fit-content",height:"fit-content"}}  onClick={()=>{setact1({active:!act1.active})}}
                        >Fetch</Badge>
                </div>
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
                <div style={{display:"flex",flexDirection:"row",width:"100%",height:"fit-content",gap:"10px"}}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content",zIndex:1, background:"#FFFFFF"}}>
                    <Badge size={"2"} variant="classic" highContrast style={{display:"flex",width:"fit-content",height:"fit-content"}}  onClick={()=>{setact2({active:!act2.active})}}
                        >Fetch</Badge>
                </div>
                <div style={{display:"flex",flexDirection:"row",
                zIndex:0,
                    width:"fit-content",
                    transform:act2.active?"translateX(0)":"translateX(-100%)",         
            flexGrow:"none",transition: "transform 300ms ease-in-out",
            gap:"10px"
                }}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="button" style={{color:type.hardware?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center", border:act2.active?"dashed 1px black":"none",padding:"3px",background:type.hardware&&act2.active?"#2362DF":"none"}} onClick={()=>type_change("hardware")}>Hardware</Badge>
                    
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge"  style={{color:type.software?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center", border:act2.active?"dashed 1px black":"none",padding:"3px",background:type.software&&act2.active?"#2362DF":"none"}} onClick={()=>type_change("software")}>Software</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge" style={{color:type.networking?"#FFFFFF":"#62758D",borderRadius:"5px",
                        cursor:"pointer",width:"100px",justifyContent:"center",
                        border:act2.active?"dashed 1px black":"none"
                        ,padding:"3px",background:type.networking&&act2.active?"#2362DF":"none"}} onClick={()=>type_change("networking")}>Networking</Badge>
                </div>
                </div>
                
                
                
                </div>
        <p onClick={()=>{setact1({active:!act1.active})}}>Type</p>
        <div style={{
            display:"flex",flexDirection:'row',
            width:"fit-content",
            transform:act1.active?"translateX(0)":"translateX(-100%)",
        background:"#03103B 90%",flexGrow:"none",transition: "transform 300ms ease-in-out"
        }}> 
        <Text onClick={()=>type_change("hardware")}
        >James</Text>
        <p>Volume 2</p>
        </div>
         <p onClick={()=>{setact2({active:!act2.active})}}>State</p>
        
        </>
    )
}

// return (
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