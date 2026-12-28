import { Badge, Card, Tabs, Text, TextField } from "@radix-ui/themes";
import { Search, SquareUser, User, X } from "lucide-react";


export default function Reassign_admin_tickets({ open,click }) {
    

    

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
                            <div style={{display:"flex",flexDirection:"row",width:"100%"}}>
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
                            </div>
                            <div style={{marginTop:"10px",display:"flex",flexDirection:"column",width:"100%",gap:"15px"}}>
                                <Card style={{display:"flex",flexDirection:"column",boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
               }}>
                                    <div style={{display:"flex",flexDirection:'row',alignItems:'center',gap:"10px"}}>
                                    <User size={"80px"} color="#77716B" ></User>
                                    <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
                                        <Text weight={"medium"} size={"7"}>James User</Text>
                                          <Text size={"3"} weight="regular" style={{color:"#77716B"}}>Staff ID 546621</Text>
                                    </div>
                                    <div>
                                        <Badge size={"3"}>Available</Badge>
                                    </div>
                                  
                                    </div>
                                    <div style={{width:"100%",justifyContent:"right",alignItems:"flex-end",display:"flex"}}>
                                      <button style={{width:"15%",borderRadius:"8px",background:"#03103B 90%",color:"#FFFFFF",padding:"5px"}}>Assign</button>
                                      </div>

                                </Card>
                                 <Card style={{display:"flex",flexDirection:"column",boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
               }}>
                                    <div style={{display:"flex",flexDirection:'row',alignItems:'center',gap:"10px"}}>
                                    <User size={"80px"} color="#77716B" ></User>
                                    <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
                                        <Text weight={"medium"} size={"7"}>James User</Text>
                                          <Text size={"3"} weight="regular" style={{color:"#77716B"}}>Staff ID 546621</Text>
                                    </div>
                                    <div>
                                        <Badge size={"3"}>Available</Badge>
                                    </div>
                                  
                                    </div>
                                    <div style={{width:"100%",justifyContent:"right",alignItems:"flex-end",display:"flex"}}>
                                      <button style={{width:"15%",borderRadius:"8px",background:"#03103B 90%",color:"#FFFFFF",padding:"5px"}}>Assign</button>
                                      </div>

                                </Card>
                                
                            </div>
                            </div>
                            
                        </Tabs.Content>
                    </Tabs.Root>
                </div>

            </div>
        </>
    );
}