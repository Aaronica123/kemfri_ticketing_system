import { connect } from "@/axios/axios"
import { Badge, Button, Card, Link, Skeleton, Table, Text, TextField } from "@radix-ui/themes"
import { useEffect, useState } from "react"
import Reassign_admin_tickets from "./reassign_tickets"
import { supabase } from "@/auth/supabase"
import { ArrowLeft, ArrowRight, CircleX, EllipsisVertical, Search, TriangleExclamationPoint } from "lucide-react"


export default function Fetch_admin_tickets(){
    const [act1,setact1]=useState({active:false})
     const [act2,setact2]=useState({active:false})
     const[st,setst]=useState(false);
     const [dis,setdis]=useState([]);
     const[loading,setloading]=useState(false);
     const[error,seterror]=useState(false);
     const [da,setda]=useState([]);
     const[nav_active,setnav_active]=useState("reassign");
     const[activeRow,setactiveRow]=useState(null);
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
    const LoadingRow = ({ columns }) => (
  <Table.Row>
    {Array.from({ length: columns }).map((_, i) => (
      <Table.Cell key={i}>
        <Skeleton />
      </Table.Cell>
    ))}
  </Table.Row>
);
    const fetch=async()=>{
        try {
            
       seterror(false);
        setloading(true);
        const type1=Object.values(type);
        const state1=Object.values(state);
        const data=await connect.post("admin_fetch",{
            index:values.index,
            filter:[type1,state1]
        })
        if(data.status==200){
            // alert("fetched");
            const fetched=data.data.data.map((v)=>Object.values(v));
            setdis(fetched);
            setvalues({index:data.data.index,pages:data.data.pages})

        }
         setloading(false);
         seterror(false);
        
         } catch (error) {
            console.log(error);
            setloading(false);
            seterror(true);
        }
    }
    const rend=(arr)=>{
       setda(arr) 
       setnav_active("reassign")
       setst(!st);
    }
    useEffect(()=>{
        fetch();
    },[])
   
    return(
        <>
 <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"10px"}}>
      <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column"}}>
            <Text size={"7"} style={{color:"#172C50",fontFamily:"Inter" }} weight={"medium"}>Fetch All Tickets</Text>
                             <Text weight={"regular"} size={"2"} style={{fontFamily:"Inter",color:"#60798D"}}>
                                You can view all tickets and reassign them as well</Text>
        </div>
        
        
        <div style={{display:"flex",flexDirection:"row",alignItems:"center",gap:"5px"}}>
            <button type="button" 
         style={{width:"fit-content",display:"flex",flexDirection:"row",borderRadius:"8px",background:"#03103B 90%",justifyContent:"center",alignItems:"center",gap:"10px",color:"#FFFFFF",padding:"4px"}}
             onClick={fetch}                      
            >
            
            <Text size={"2"} style={{fontFamily:"Inter",marginLeft:"5px",letterSpacing:"1px"}}>Filter</Text>
                              
                <Search size={"15px"}></Search>
               
            </button>
         
        <Reassign_admin_tickets open={st} children={da} click={()=>setst(false)}/>
            
           
            
        <div style={{display:"flex",flexDirection:"row",width:"fit-content",height:"fit-content",gap:"10px"}}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content",zIndex:1, background:"#FFFFFF"}}>
                    <Badge size={"2"} variant="classic" highContrast style={{display:"flex",width:"fit-content",height:"fit-content",border:"solid 1px black",background:"none"}}  onClick={()=>{setact1({active:!act1.active})}}
                        >Category
                       { act1.active?
                       <ArrowLeft size={"15px"}></ArrowLeft>:
                        <ArrowRight  size={"15px"}></ArrowRight>
                       }
                        </Badge>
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
                    <Badge size={"2"} color="green" variant="classic" highContrast style={{display:"flex",width:"fit-content",height:"fit-content",border:"solid 1px black",background:"none"}}
                     onClick={()=>{setact2({active:!act2.active})}}
                        >Urgency
                        
                        { act2.active?
                       <ArrowLeft size={"15px"}></ArrowLeft>:
                        <ArrowRight  size={"15px"}></ArrowRight>
                       }
                        </Badge>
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
      <div style={{
    height:"100%",width:"100%",display:"flex",flexDirection:"column",overflow:"hidden",
    background:"#FFFFFF",border:"1px solid #D9E5F3",borderRadius:"10px"}}>

    <Table.Root style={{flex:1,minHeight:0,display:"flex",flexDirection:"column"
        

    }}>
                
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
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Actions</Text>
                            </Table.Cell> 
                            
                        </Table.Row>
                  
                    <Table.Body 
                    style={{
           // anchor for the absolute footer
    flex: 1,
    overflowY: "auto",
    
    minHeight: 0,
    paddingBottom: "40px",  
    height:"400px"    // reserve space for the pinned footer
  }}>
                      {loading
    ? loading?
        Array.from({ length: Math.ceil(400 / 48) }).map((_, rowIndex) => (
        <Table.Row key={rowIndex} style={{ height: 48 }}>
          {Array.from({ length: 13 }).map((_, i) => {
            // empty leading cell
            if (i === 0) return <Table.Cell key={i} />;

            return (
              <Table.Cell key={i}>
                <Skeleton
                  width={
                    i === 3 ? "95%" :        // Description — longest
                    i === 8 || i === 9 ? "80%" : // Staff Id & User Id — second longest
                    i === 10 ? "85%" :       // Created date
                    i === 11 ? "65%" :       // Resolved
                    i === 1 || i === 7 ? "45%" : // Ticket ID / Branch
                    i === 12 ? "20px" :      // Actions icon
                    "60%"                    // Category, State, Urgency, Team
                  }
                  height={i === 12 ? "20px" : "20px"}
                  style={i === 12 ? { borderRadius: "50%" } : undefined}
                />
              </Table.Cell>
            );
          })}
        </Table.Row>
      ))
    : ""
                            :
                        dis.length<=0?
<div style={{
  position: "absolute",
  inset: 0,                    // top/right/bottom/left: 0
  zIndex: 1,
  display: "flex",
  alignItems: "center",        // vertical center
  justifyContent: "center",    // horizontal center
  background: "rgba(255,255,255,0.85)",
}}>
                            <Card>
                                
                                <div style={{display:"flex",width:"100%",justifyContent:"center"}}>
                                {error?<CircleX
                                size={"50px"} color="red"
                                ></CircleX>:    
                                <TriangleExclamationPoint size={"50px"} color="orange"></TriangleExclamationPoint>
}
                            </div>
                            <div style={{width:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
                                <Text size={"5"} weight={"bold"}>
                                     {error?
                                     "Server Timeout"
                                     :
                                    "No Tickets"
                                     }
                                    </Text>
                              {/* <Text size={"2"} weight={"regular"} style={{color:"#7d7d7dd2",gap:"5px"}}> */}
                                {error?
                                <Text size={"2"} weight={"regular"} style={{color:"#7d7d7dd2",gap:"5px"}}>
                                Could not establish server connection contact admin or try later
                                </Text> 
                                :
                                <Text size={"2"} weight={"regular"} style={{color:"#7d7d7dd2",gap:"5px"}}>
                                No tickets have been found try creating a   <Link href="/submit" style={{ color: "blue", textDecoration: "underline" }}>
    ticket
  </Link>{" "}
                                                             first
                                                             </Text> 
                                                             }  </div>
                            </Card>
                        </div>
                        :
                        dis.map((item,index)=>(
                            
                            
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
                            <Table.Cell>
 <div
  onClick={(e) => {
    e.stopPropagation();
    setactiveRow(activeRow === index ? null : index);
    rend(item);
  }}
 
   className="elip"

>
  <EllipsisVertical />

  {/* <div
    style={{
      position: "absolute",
      top: "100%",
      right: 0,
      display: "flex",
      flexDirection: "row",
      gap: 8,
      padding: "6px 10px",
      background: "#fff",
      border: "1px solid #d0d7e2",
      borderRadius: 8,
      boxShadow: "0 6px 16px rgba(21,44,74,0.12)",
      zIndex: 10,

      // animation
      opacity: activeRow === index ? 1 : 0,
      transform: activeRow === index ? "translateY(0) scale(1)" : "translateY(-6px) scale(0.96)",
      pointerEvents: activeRow === index ? "auto" : "none",
      transition: "opacity 180ms ease, transform 180ms ease",
    }}
  >
<button
  onClick={(e) => {
    e.stopPropagation();
    setactiveRow(null);        // close the ellipsis menu
    rend(item, "reassign");    // open sidebar on Reassign tab
  }}
>
  User 1
</button>
<button
  onClick={(e) => {
    e.stopPropagation();
    setactiveRow(null);        // close the ellipsis menu
    rend(item, "view");        // open sidebar on View tab
  }}
>
  User 2
</button>
  </div> */}
</div>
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
        </div>
        </>
    )
}
