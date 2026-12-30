import { supabase } from "@/auth/supabase";
import { connect } from "@/axios/axios";
import { Badge, Card, Tabs, Text, TextField } from "@radix-ui/themes";
import { CircleX, Eye, LogOut, Search, SquareUser, User, X } from "lucide-react";
import { useEffect, useState } from "react";


export default function Reassign_admin_tickets({ open,click,children }) {
    const[data,setdata]=useState([])

    console.log(children)

    const reassign=async(e)=>{
        const res=await connect.post("admin_reassign",{
            ticket_id:e[0],
            current_staff:e[1],
            created:e[2],
            state:"assigned",
            staff_id:e[3]
        })
        if(res.status==200||res.status==201){
            alert("Reassign success")
            return;
        }
        else{
            console.log(res);
            alert("An error occured");
            return;
        }
    }
    
useEffect(()=>{
    const p=children??[];
    if(p.length>0&&p?.[3]!="resolved"){
     const db=async(e)=>{
        console.log(1)
        console.log(e)
        console.log(p[4])
        
       const {data:da1,error}=await supabase.schema("usecase_kemfri").from("staff").select("staff_id,first_name,last_name,staff_category,state").in("staff_category",[e]).order("state",{ascending:true});
         console.log(2)
       console.log(da1);
       console.log(error)
       if(error){
        console.log(error)
        alert("An error occured")
        throw new Error(error.message);
       }
       console.log(2)
       const fetched=da1.map((val)=>Object.values(val))
       console.log(fetched)
       setdata(fetched);
       return;
    }
    db(children?.[1]);
}else{
    return;
}
},[children])


    

    return (
        <>
            {/* backdrop */}
            <div
                onClick={click}
                style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 2,
                    backdropFilter: "blur(5px)",
                    background: "rgba(0,0,0,0.15)",
                    opacity: open ? 1 : 0,
                    pointerEvents: open ? "auto" : "none",
                    transition: "opacity 300ms ease-in-out",
                }}
            />

            {/* left panel */}
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: "65%",
                    zIndex: 3,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start", // children go to the left
                    
                    transform: open ? "translateX(0)" : "translateX(100%)",
                    transition: "transform 300ms ease-in-out",
                    willChange: "transform",
                    borderTopLeftRadius:"10px",
                    borderBottomLeftRadius:"10px",
                    background:"#FFFFFF 90%",
                    
                  
                }}
            >
                <div style={{display:"flex",padding:"5px"}}>
                <button style={{padding:"5px",display:"flex",flexDirection:"row",background:"#861919",cursor:"pointer"
                    ,gap:"5px",alignItems:"center",justifyContent:"center",borderRadius:"5px",
                    }} type="button" onClick={click}>
                   
                    <Text size={"3"} style={{color:"#FFFFFF",fontFamily:"Inter"}}>Close</Text>
                     <X size={"20px"} color="#FFFFFF"></X>
                </button>
                </div>
                <div style={{ width: "100%" }}>
                    <Tabs.Root defaultValue="reassign">
                        <Tabs.List>
                        <Tabs.Trigger value="reassign">
                            Reassigns
                        </Tabs.Trigger>
                        <Tabs.Trigger value="view">
                            View
                        </Tabs.Trigger>
                        </Tabs.List>
                        <Tabs.Content value="reassign">
                            <div style={{display:"flex",flexDirection:"column",padding:"5px",gap:"10px",width:"100%"}}>
                            <div style={{display:"flex",flexDirection:"column"}}>
                                <Text size={"6"} weight={"bold"}>Reassign Ticket</Text>
                                <Text>Reassign the current ticket to a staff of choice</Text>
                            </div>
                             
                            
                           {children?.[3]=="resolved"?
                       <div style={{display:"flex",flexDirection:"row",width:"100%",justifyContent:"center"}}>
                        <Card
                        style={{display:"flex",flexDirection:"column",
                            justifyContent:"center",width:"fit-content"
                            ,gap:"10px"
                            ,boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
                        }}>
                            <div style={{display:"flex",width:"100%",justifyContent:"center"}}>
                                <CircleX size={"50px"} color="red"></CircleX>
                            </div>
                            <div style={{width:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
                                <Text size={"5"} weight={"bold"}>Assigned Ticket Action Denied</Text>
                                 <Text size={"2"} weight={"regular"} style={{color:"#7d7d7dd2"}}>The selected tickets is already resolved and therefore cannot be reassigned</Text>
                            </div>
                            <div style={{display:"flex",flexDirection:"row",justifyContent:"center",gap:"10px"}}>
                                <button 
                                onClick={click}
                                style={{width:"30%",

                                    boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
                    
                                    ,
                                    cursor:"pointer",borderRadius:"8px",background:"#03103B 90%",color:"#FFFFFF",padding:"5px"

                                }}>
                                   
                                  <Text size={"4"} style={{fontFamily:"Inter",display:"flex",flexDirection:"row",
                                  gap:"8px",
                                    alignItems:"center",justifyContent:"center",
                                    letterSpacing:"1px",
                                    wordSpacing:"1px"}}>
                                    <Eye size={"20px"}></Eye>
                                    
                                    View Ticket
                                    </Text>  </button>
                                 <button 
                                 type="button"
                                 onClick={click}
                                 style={{width:"30%",
                                     cursor:"pointer",
                                     boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
                    
                                     ,borderRadius:"8px",border:"solid 1px #03103B",color:"#030303",padding:"5px"

                                }}>
                                    
                                     <Text size={"4"} style={{fontFamily:"Inter",display:"flex",flexDirection:"row",
                                  gap:"8px",
                                    alignItems:"center",justifyContent:"center",letterSpacing:"1px"}}>
                                   
                                    <LogOut></LogOut>
                                   Exit
                                    </Text>
                                </button>
                            </div>
                        </Card>
                        </div>
                        :   
                         <div style={{display:"flex",flexDirection:"column",width:"100%",justifyContent:"center"}}>
                             
                           <div style={{display:"flex",flexDirection:"row",alignItems:"center",gap:"10px",width:"100%"}}>
                            <TextField.Root size={"3"} placeholder="Search for staff by name" style={{width:"100%"}}>
                                <TextField.Slot>
                                <Search color="#77716B"></Search>
                                </TextField.Slot>
                            </TextField.Root>
                            <button style={{padding:"5px",background:"#080747de",borderRadius:"8px"}}>
                                <Search size={"25px"} color="#FFFFFF"></Search>
                            </button>
                           </div>
                            
                           <div style={{marginTop:"10px",
                            display:"grid",gridAutoRows:"max-content",
                            maxHeight:"calc(100vh - 250px)",width:"100%",gap:"15px",overflowY:"auto",overflowX:"hidden",
                             paddingBottom:"20px"}}>
                                 
                                    {data?.map((v)=>(
                                        
                                        <Card style={{display:"flex",flexDirection:"column",
                                            boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
               }}>
                                    <div style={{display:"flex",flexDirection:'row',alignItems:'center',gap:"10px"}}>
                                    <User size={"80px"} color="#77716B" ></User>
                                    <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
                                        <Text weight={"medium"} size={"7"}>{v[1]} {v[2]}</Text>
                                          <Text size={"3"} weight="regular" style={{color:"#77716B"}}>Staff ID {v[0]}</Text>
                                    </div>
                                    <div>
                                        <Badge color={v[4]?"red":"green"} size={"3"}>{v[4]?"Occupied":"Available"}</Badge>
                                    </div>
                                  
                                    </div>
                                    <div style={{width:"100%",justifyContent:"right",alignItems:"flex-end",display:"flex"}}>
                                      <button style={{width:"15%",borderRadius:"8px",background:"#03103B 90%",color:"#FFFFFF",padding:"5px"}}
                                      onClick={()=>reassign([children[0],children[7],children[9],v[0]])}
                                      >Assign</button>
                                      </div>

                                </Card>
                                    ))}
                                    
                                
                                
                            </div>
                           </div>
                              }
                              </div>
                        </Tabs.Content>
                    </Tabs.Root>
                     </div>
                   
                </div>
                

            {/* </div> */}
        </>
    );
}