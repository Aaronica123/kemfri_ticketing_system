import { AlertDialog, Button, Card, DropdownMenu, Link, Skeleton, Spinner, Table, TextField } from "@radix-ui/themes";
import Main_Text, { Head_Text, Input_Field } from "../ui/text";
import { useState } from "react";
import con, { connect } from "../axios/axios";
import { useEffect } from "react";
import {AlertTriangle, CircleX, EllipsisVertical, TriangleExclamationPoint} from "lucide-react";
import { CheckCircle } from "lucide-react";
import { XCircle } from "lucide-react";
import { Badge } from "@radix-ui/themes";
import { Search } from "lucide-react";
import { RefreshCcw } from "lucide-react";
import { ListX } from "lucide-react";
import { Head_Mess } from "../ui/text";
import { Heading } from "@radix-ui/themes";
import { Text } from "@radix-ui/themes";
import { useMediaQuery } from "react-responsive";
import { Check_auth } from "../auth/new_auth";
import Header_txt from "../../reusable/text";
import { Child_text3 } from "../../reusable/text";
import { SquareExclamationPoint,Bell } from "lucide-react";
import {toast} from "sonner"
import "./My_tickets.css"
import Expand_Mytickets from "@/ui/expand-tickets";
export default function MyTickets(){
    const [expand,setexpand]=useState(false);
    const [ch,setch]=useState([]);
    const [final,setfinal]=useState([]);
    const [index,setindex]=useState(1);
    const [total,settotal]=useState("");
    const[loading,setloading]=useState(false);
    const[error,seterror]=useState(false);
    const[track,settrack]=useState(false);
    const [input,setinput]=useState({ticket_id:""})
    const [load,setload]=useState(false);
    const min=useMediaQuery({maxWidth:"768px"})
    const[type,settype]=useState(null);
    const{user}=Check_auth();
    const mp=[1,2,3,4];
    const[myfetch,setfetch]=useState([])
    
    const[fil,setfilter]=useState({assigned:null,pending:null,underway:null,resolved:null})
    
    const monitor=(value)=>{

        if( !fil[value]){
            setfilter((data)=>({
                ...data,
                [value]:value
            }
            ))
        }
        else{
            setfilter((data)=>({
                ...data,
                [value]:null
            }))
        }
        console.log(fil)
    }
    const change=(e)=>{
        const {name,value}=e.target;
        setinput((data)=>({
            ...data,
            [name]:value
        }))
    }
    
    const next=async()=>{
        if(index<total){
            setindex(index+1)
        }
        // await fetch();
        // set_final_index(index);
    }
    const back=async()=>{
        if(index>1 &&index<=total){
            setindex(index-1)
        }
        // await fetch();
        // set_final_index(index);
    }
    const fetch_tickets=async(type)=>{
        try {
            
        
        settrack(false)
        setloading(true)
        settype(type)
        let data;
        if(fil.assigned&&fil.pending&&fil.resolved&&fil.underway){
            toast(
  <div style={{display:"flex",flexDirection:"row",alignItems:"center", gap:"10px",}}>
  <SquareExclamationPoint color="#2362DF"></SquareExclamationPoint>       
  <div style={{width:"fit-content",display:"flex",flexDirection:"column"}}>
  <Text weight={"bold"} style={{fontFamily:"Inter"}}>Filter Failed</Text>
 
  <Child_text3>You cannot select all filters</Child_text3>
  </div>
  </div>,{position:"top-right",action:{label:"Close",onClick:()=>{}},actionButtonStyle:{background:"#FFFFFF",color:"#2362DF",},
  style:{background:"#EDF4FF",border:"1px solid #C7DBFF"}});
        }
         const loadingToastId=toast(
  <div style={{display:"flex",flexDirection:"row",alignItems:"center", gap:"10px"}}>
    <Spinner color="#2362DF" /> {/* or your loading icon */}
    <div style={{width:"fit-content",display:"flex",flexDirection:"column"}}>
      <Text weight={"bold"} style={{fontFamily:"Inter"}}>Fetching...</Text>
      <Child_text3>Please wait while we fetch the ticket</Child_text3>
    </div>
  </div>,
  {
    position: "top-right",
    style: {background:"#EDF4FF", border:"1px solid #C7DBFF"},
  }
);
        if(fil.assigned||fil.pending||fil.resolved||fil.underway){

        data=await connect.post('/fetch_ticket',{
            index:index,
            all:false,
            filter:fil
        })
        toast.dismiss(loadingToastId); 
        }
        else{
        data=await connect.post('/fetch_ticket',{
            index:index,
            all:true,
            filter:null
        })
        toast.dismiss(loadingToastId);
    }

    console.log(data.data.data)
        if(data.data?.data){
            setloading(false)
        toast(
  <div style={{display:"flex",flexDirection:"row",alignItems:"center", gap:"10px",}}>
  <Bell color="#2362DF"></Bell>       
  <div style={{width:"fit-content",display:"flex",flexDirection:"column"}}>
  Fetched data
  <Child_text3>Your table data has been fetched</Child_text3>
  </div>
  </div>,{position:"top-right",action:{label:"Close",onClick:()=>{}},actionButtonStyle:{background:"#FFFFFF",color:"#2362DF",},
  style:{background:"#EDF4FF",border:"1px solid #C7DBFF"}});    
        const fetched=data.data.data.map((val)=>Object.values(val))
         setfetch(fetched)
         settrack(true)
         setload(false)
          setloading(false)
        }
        else{
             toast(
  <div style={{display:"flex",flexDirection:"row",alignItems:"center", gap:"10px",}}>
  <Bell color="#2362DF"></Bell>       
  <div style={{width:"fit-content",display:"flex",flexDirection:"column"}}>
  No data
  <Child_text3>Sorry the filter data doesnt exist</Child_text3>
  </div>
  </div>,{position:"top-right",action:{label:"Close",onClick:()=>{}},actionButtonStyle:{background:"#FFFFFF",color:"#2362DF",},
  style:{background:"#EDF4FF",border:"1px solid #C7DBFF"}});  
            setfetch([]);
            setfinal([]);
            settrack(true)
            setload(true)
             setloading(false)
        }
        
       } catch (error) {

            setloading(false);
            seterror(true);
            return;
        } 
       
    }
    useEffect(()=>{
        fetch_tickets(null)
    },[])

    const fetch=async()=>{
        settrack(false);
        await con().get(`/get_tickets?ind=${index}`).then((data)=>{
            // alert('Data fetched');            
           const transformedData = data.data.data.map(item => Object.values(item));
           setfinal(transformedData);
          console.log(data.data.total)
          settotal(data.data.total)
          settrack(true);
          
          if(transformedData.length>0){
                setinput({ticket_id:""})
                setload(false)
            }
            else{
                setload(true);
            }
            
        }).catch((error)=>{
            console.log(error);
            settrack(true);
            setload(true)
            // alert('failed to fetch')
        })
    }
    const filter=async(e)=>{
        e.preventDefault();
        settrack(false);
        console.log(input.ticket_id)
        await con().get(`/filter_tickets?filter=${input.ticket_id}`).then((data)=>{
            console.log(data.data);
            const fetched=data.data?.data?.map((value)=>Object.values(value));
            setfinal(fetched);
            settrack(true);
            if(fetched.length>0){
                setinput({ticket_id:""})
                setload(false)
            }
            else{
                setload(true);
            }

            

        }).catch((error)=>{
            settrack(true);
            setload(true)
            console.log(error);
        })
    }
    useEffect(()=>{
        fetch(type);
    },[index]);

    // const ft=()=>{
    //     console.log(Object.values(arr[0]));
    //     arr.forEach((item)=>{
    //         final.push(Object.values(item))
    //     })
    //     console.log(final)
    // }

    return (
        <>
        {/* <Button onClick={ft}>Click</Button> */}
        <div style={{width:"100%",height:"100%",display:"flex",
            flexDirection:"column",justifyContent:"left",gap:"10px",marginLeft:"25px",
            overflowX:"hidden"
        }}>
            <Expand_Mytickets click={()=>setexpand(false)} open={expand} children={ch}/>
            {/* <div><Main_Text>{total}</Main_Text></div> */}
            <div style={{display:"flex",flexDirection:"column",gap:"2px",
                justifyContent:"left",width:"100%",height:"fit-content"
            }}>
                <Heading weight={"bold"} style={{fontSize:"20px",fontFamily:"sans-serif"}} color="black">My Tickets</Heading>
                <Text weight={"light"} style={{fontSize:"18px",fontFamily:"sans-serif",color:"#6B7280"}}>Track status</Text>
           
            </div>
            <div style={{display:"flex",flexDirection:"column",flexWrap:"nowrap",
                width:"100%",height:"fit-content",gap:"15px"
            }}>
                <div style={{display:"flex",width:"fit-content",flex:1,height:"fit-content",gap:"5px"}}>
                    
                   
                    <TextField.Root
                    size={"3"}
                    style={{width:"100%",color:"black"}}
                    placeholder={"Search Tickets..."} name={"ticket_id"} value={input.ticket_id} onChange={change}>
                    </TextField.Root>
                    <Button variant="classic" highContrast color="blue" style={{cursor:"pointer"}} onClick={filter}><Search></Search></Button>
                </div>
                <div className="mytickets_filter_parent">
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                    <Button type="button" size={"2"} variant="classic" highContrast style={{width:"100%"}} onClick={()=>{fetch_tickets(null)}}>Fetch</Button>
                </div>
                {/* <div
                style={{display:"flex",flexDirection:"row",width:"100%",height:"fit-content",gap:"10px",flexWrap:"wrap"}}
                > */}
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="button" style={{color:fil.pending?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.pending?"#2362DF":"none"}} onClick={()=>{monitor("pending")}}>Pending</Badge>
                    
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge"  style={{color:fil.assigned?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.assigned?"#2362DF":"none"}} onClick={()=>{monitor("assigned")}}>Assigned</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge" style={{color:fil.underway?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.underway?"#2362DF":"none"}} onClick={()=>{monitor("underway")}}>Underway</Badge>
                </div>
                <div style={{display:"flex",width:"fit-content",height:"fit-content"}}>
                     <Badge type="Badge"  style={{color:fil.resolved?"#FFFFFF":"#62758D",borderRadius:"5px",cursor:"pointer",width:"100px",justifyContent:"center",border:"dashed 1px black",padding:"3px",background:fil.resolved?"#2362DF":"none"}} onClick={()=>{monitor("resolved")}}>Resolved</Badge>
                </div>
                </div>
                
            </div>
            <div className="mytickets_card">
                {loading?
                <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                {mp.map(()=>(
                    <Skeleton>
                    <Card  style={{display:"flex",flexDirection:"column",height:"100%",width:"90%",gap:"10px",minHeight:"fit-content",boxShadow: "0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)"}}>
                    <div style={{display:"flex",width:"100%"}}>
                        <Text size={"2"} weight={"light"}>
                            Created on {new Date().toLocaleDateString("us",{dateStyle:"full"})}
                        </Text>
                    </div>
                    <div style={{display:"flex",flexDirection:"row",width:"100%"}}>
                        <div style={{display:"flex",width:"100%",flexDirection:"column"}}> 
                            <Text size={"5"} weight={"regular"}>
                         
                            </Text>
                            <Text size={"3"}>
                               
                            </Text>
                        </div>
                        <div style={{display:"flex",width:"fit-content"}}>
                            <Badge></Badge>
                        </div>
                    </div>
                        <button 
                        
                        style={{display:"flex",width:"100%",border:"solid 1px black",padding:"3px",
                            borderRadius:"5px",justifyContent:"center",marginTop:"10px",color:"#FFFFFF",background:"#03103B 90%"}}>
                            <Text>Expand</Text>
                        </button>
                   
                </Card>
                </Skeleton>
                ))}    
               
                </div>
                :myfetch.length<=0?                        
                        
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
                                                    
                                                
                :myfetch.map((val,index)=>(

              
                <Card  style={{display:"flex",flexDirection:"column",height:"100%",width:"90%",gap:"10px",minHeight:"fit-content",boxShadow: "0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)"}}>
                    
                    <div style={{display:"flex",width:"100%"}}>
                        <Text size={"2"} weight={"light"}>
                            Created on {new Date(val?.[5]).toLocaleDateString("us",{dateStyle:"full"})}
                        </Text>
                    </div>
                    <div style={{display:"flex",flexDirection:"row",width:"100%"}}>
                        <div style={{display:"flex",width:"100%",flexDirection:"column"}}> 
                            <Text size={"5"} weight={"regular"}>
                                {val[0]}
                            </Text>
                            <Text size={"3"}>
                                {val[1]}
                            </Text>
                        </div>
                        <div style={{display:"flex",width:"fit-content"}}>
                            <Badge color={val[3]=="assigned"?"yellow":val[3]=="pending"?"red":"green"}>{val[3]}</Badge>
                        </div>
                    </div>
                        <button
                        type="button"
                        onClick={()=>{setexpand(!expand);setch(val);}}
                        style={{display:"flex",width:"100%",border:"solid 1px black",padding:"5px",
                            borderRadius:"5px",justifyContent:"center",marginTop:"10px",color:"#FFFFFF",background:"#03103B 90%"}}>
                            <Text>Expand</Text>
                        </button>
                   
                </Card>
                  ))
                }
            </div>
            <div className="mytickets_table">
                <Table.Root style={{position:"relative",height:"100%",display:"flex",width:"100%",background:"#FFFFFF",border:"1px solid #D9E5F3",borderRadius:"10px"}}>
                    
                        <Table.Row style={{width:"100%",background:"#F5F8FC"}}>
                            <Table.Cell></Table.Cell>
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
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Description</Text>
                            </Table.Cell>
                             <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Status</Text>
                            </Table.Cell>   
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Team</Text>
                            </Table.Cell> 
                            <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Date Created</Text>
                            </Table.Cell> 
                             <Table.Cell >
                                <Text weight={"medium"} style={{color:"#62758D",fontFamily:"Inter"}}>Actions</Text>
                            </Table.Cell>
                        </Table.Row>
                  
                    <Table.Body >

                        {
                        loading?loading?
        Array.from({ length: Math.ceil(400 / 48) }).map((_, rowIndex) => (
        <Table.Row key={rowIndex} style={{ height: 48 }}>
          {Array.from({ length: 8 }).map((_, i) => {
            // empty leading cell
         if (i === 0) return <Table.Cell key={i} />;

            return (
              <Table.Cell key={i}>
                <Skeleton
                  width={
                    i === 1 ? "50%" :        // Description — longest
                    i === 2 || i === 3 ? "50" : // Staff Id & User Id — second longest
                    i === 6 ? "50" :       // Created date
                    "65%"        // Category, State, Urgency, Team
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
                        myfetch.length<=0?
                        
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
                        :myfetch.map((item,index)=>(
                            
                            
                            <Table.Row  key={index} className="row">
                                <Table.Cell>
                                     <Text weight={"medium"} size={"2"} style={{color:"#62758D",fontFamily:"Inter"}}>
                                    {index+1}
                                    </Text>
                                </Table.Cell>
                            {item.map((value,ind)=>(
                               
                                <Table.Cell  key={ind}>
                                    {ind==3?<Badge color={value=="assigned"?"yellow":value=="pending"?"red":"green"}>{value}</Badge>:
                                    ind==5?<Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                                        {new Date(value).toLocaleDateString('en-US',{dateStyle:"full"})}</Text>
                                    :
                                    ind==0?
                                    <Text weight={"medium"} size={"2"} style={{color:"#62758D",fontFamily:"Inter"}}>
                                    {value}
                                    </Text>:ind==2?
                                    <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                              {String(value).slice(0,50)}...      
                                    </Text>
                                    :
                                    <Text weight={"medium"} size={"2"} style={{color:"#152C4A",fontFamily:"Inter"}}>
                                    {value}
                                    </Text>
                                    }
                                </Table.Cell>
                                
                                
                            ))}
                            <Table.Cell>
                             <div
                              onClick={(e) => {
                                e.stopPropagation();
                               setexpand(!expand);setch(item);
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
                        <Table.Row style={{position:"absolute"}}></Table.Row>
                        
                        </Table.Body>
                    

                </Table.Root>
                
            </div>
        </div>
        </>
    )
}