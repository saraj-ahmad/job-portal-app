import "./config/instrument.js"
import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node"
import { clerkWebhooks } from "./controllers/webhooks.js"





// initilize express 
const app = express()

// connect to database
 connectDB()

// midlware 
 app.use(cors())
 app.use(express.json())

 // routes 
 app.get('/',(req,res)=> res.send("api working"))
 app.get("/debug-sentry",function mainHandler(req,res){
  throw new Error ("my first sentry error");
 }
 );
app.post('/webhooks',clerkWebhooks)
 

 //port
 const PORT = process.env.PORT || 5000

 Sentry.setupExpressErrorHandler(app);

 app.listen(PORT, ()=>{
    console.log(`server is runing on port ${PORT}`);
 })