import express from "express";
import { configDotenv } from "dotenv";
// import Rate from "./connection/redis.js";
// import CreateSession from "./sessions/create.js";
// import StatusSession from "./sessions/status.js";
// import UpdateSession from "./sessions/update.js";
// import DeletSession from "./sessions/delete.js";
// import Getcache from "./cache/get.js";
// import CheckStatusLogin from "./actions/status.js";
import cors from "cors";
import { classifyTicket } from "./tickets/ai.js";
import Register from "./actions/create.js";
import Create_Ticket, { Upload_files } from "./tickets/create_ticket.js";
import Fetch_tickets from "./tickets/fetch_ticket.js";
import { Update_Ticket } from "./tickets/category_tickets/assigned_ticket.js";
import Assigned_ticket from "./tickets/category_tickets/assigned_ticket.js";
import { Image } from "./tickets/category_tickets/assigned_ticket.js";
import { Underway_ticket } from "./tickets/category_tickets/assigned_ticket.js";
import multer from "multer";
import Fetch_admin_tickets from "./tickets/admin/fetch_tickets.js";
import Reassign_admin_tickets, { Admin_fetch_ticket, Admin_update_tickets } from "./tickets/admin/reassign_tickets.js";
import Create_admin from "./tickets/admin/create_admin.js";

configDotenv();
const app=express();

app.use(cors({methods:["GET","POST","DELETE"],origin:[`http://localhost:5173`,`https://${process.env.frontendurl}/`]
    ,allowedHeaders:["Content-Type","Authorization"]
    ,credentials:true}))

const upload=multer({dest:'images/',limits:{fileSize:1024*1024*5,files:3}})

app.use(express.json());
// app.post('/api/rate',Rate);
// app.post('/api/create',CreateSession);
// app.get('/api/status',StatusSession);
// app.post('/api/update',UpdateSession);
// app.delete('/api/delete',DeletSession);
// app.get('/api/getcache',Getcache);
// app.get('/api/get_login_status',CheckStatusLogin);
app.post('/api/ai_ticket',classifyTicket);
app.post('/api/register',Register);
app.post('/api/create_ticket',Create_Ticket);
app.post('/api/fetch_ticket',Fetch_tickets);
app.post('/api/upload_file',upload.array('kemfri_images',3),Upload_files);
app.post('/api/update_ticket',Update_Ticket);
app.get('/api/assigned_tickets',Assigned_ticket);
app.get('/api/underway_tickets',Underway_ticket);
app.get('/api/image_download',Image);
app.post('/api/admin_fetch',Fetch_admin_tickets);
app.post('/api/admin_reassign',Reassign_admin_tickets,Admin_fetch_ticket,Admin_update_tickets);
app.post('/api/admin_create',Create_admin);
Fetch_tickets
export default app;
