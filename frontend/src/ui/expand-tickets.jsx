import { Badge, Tabs, Text } from "@radix-ui/themes"
import { Globe, MonitorCog, UserGroup, X } from "lucide-react"
import "./expand_tickets.css"

export default function Expand_Mytickets({open,click,children}){
    console.log(children)
    console.log(1)
    return(
        <>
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
                className={`my_tickets ${open?"open":""}`}
            >
                <div style={{display:"flex",padding:"5px"}}>
                <button style={{padding:"5px",display:"flex",flexDirection:"row",background:"#861919",cursor:"pointer"
                    ,gap:"5px",alignItems:"center",justifyContent:"center",borderRadius:"5px",
                    }} type="button" onClick={click}>
                   
                    <Text size={"3"} style={{color:"#FFFFFF",fontFamily:"Inter"}}>Close</Text>
                     <X size={"20px"} color="#FFFFFF"></X>
                </button>
                </div>
                
           <Tabs.Root defaultValue="view">
            <Tabs.List>
            <Tabs.Trigger value="view">View</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="view">
              <div style={{display:"flex",flexDirection:"column",padding:"5px",gap:"10px",width:"100%"}}>
                <div style={{display:"flex",flexDirection:"column"}}>
                                <Text size={"5"} weight={"bold"}>View Ticket</Text>
                                <Text size={"2"} weight={"light"}>View the expanded ticket</Text>
                            </div>
                
                 <div style={{display:"flex",flexDirection:"column",gap:"10px",width:"100%"}}>
             
                <div style={{display:"flex",flexDirection:"row",gap:'5px',width:"100%"}}>
                  
                    <Text size={"2"} weight={"medium"} style={{fontFamily:"Inter",color:"#102E49"}}>
                       Created on
                    </Text>
                    <Text size={"2"} weight={"light"}>{new Date().toLocaleDateString()}</Text>
                </div>
                <div style={{display:"flex",flexDirection:"row",alignItems:"center",height:"fit-content"}}>
                    <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
                     <Text size={"2"} weight={"medium"} style={{fontFamily:"Inter",color:"#102E49"}}>
                        Ticket ID
                    </Text>
                    <Text size={"7"} weight={"regular"} style={{width:"100%"}}>{children?.[0]}</Text>
                    </div>
                      <Badge color={children?.[3]=="assigned"?"yellow":children?.[3]=="pending"?"red":"green"}>{children?.[3]}</Badge>
                      
                </div>
                <div style={{display:"flex",flexDirection:"row",justifyContent:"space-between"}}>
                    <div style={{display:"flex",flexDirection:"column"}}>
                    <Text size={"3"} weight={"medium"} style={{fontFamily:"Inter",color:"#102E49"}}>
                        Ticket Type
                    </Text>    
                    <Text size={"4"}  weight={"regular"} style={{display:"flex",flexDirection:"row",
                        gap:"5px",fontFamily:"Inter",alignItems:"center"}}>
                    {children?.[1]=="hardware"?<MonitorCog
                    size={"15px"}></MonitorCog>:
                    children?.[1]=="newtorking"?<Globe
                    size={"15px"}></Globe>:
                    
                    <UserGroup size={"15px"}></UserGroup>
}
                    {children?.[1]}  
                    </Text>
                    </div>
                    <div style={{display:"flex",flexDirection:"column"}}>
                    <Text size={"3"} weight={"medium"} style={{fontFamily:"Inter",color:"#102E49"}}>
                        Team
                    </Text>    
                    <Text size={"4"}  weight={"regular"} style={{display:"flex",flexDirection:"row",
                        gap:"5px",fontFamily:"Inter",alignItems:"center"}}>
                    {children?.[4]=="hardware"?<MonitorCog
                    size={"15px"}></MonitorCog>:
                    children?.[4]=="newtorking"?<Globe
                    size={"15px"}></Globe>:
                    
                    <UserGroup size={"15px"}></UserGroup>
}
                    {children?.[4]}  
                    </Text>
                    </div>
                    </div>
                <div style={{display:"flex",flexDirection:"column"}}>
                    
                    <Text size={"3"} weight={"medium"} style={{fontFamily:"Inter",color:"#102E49"}}>
                        Description
                    </Text>

                    <Text size={"4"}
                     weight={"regular"} style={{fontFamily:"Inter"}}
                    >
                    {children?.[2]}
                      </Text></div>  
                    </div>  
                        </div> 
            </Tabs.Content>

           </Tabs.Root>
            </div>
        </>
    )
}