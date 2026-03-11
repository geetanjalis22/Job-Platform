import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);
import './config/instrument.js'
import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node"
import {clerkWebhooks} from './controllers/webhooks.js'
import companyRoutes from './routes/companyRoutes.js'
import connectCloudinary from "./config/cloudinary.js";
import jobRoutes from './routes/jobRoutes.js'
import userRoutes from './routes/userRoutes.js'
import {clerkMiddleware} from '@clerk/express'
//Initialize Express
const app= express()
//Connect to database
await connectDB()
await connectCloudinary()

//Middlewares
app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())
//Routes
app.get('/', (req,res)=> res.send("API Working"))
/*app.post('/api/company/register', (req, res) => {
      res.send('DIRECT REGISTER HIT');
    });
*/
app.get("/debug-sentry", function mainHandler(req, res){
    throw new Error("My first Sentry error!");
});
app.post('/webhooks', clerkWebhooks)

app.use('/api/company', companyRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/users', userRoutes)
//Port
const PORT= process.env.PORT || 5000

Sentry.setupExpressErrorHandler(app);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})


//10:19:55 slack@demo.com Pass:5678 accenture@gmail.com Pass:3436
//http://localhost:5000/api/company/register
//https://job-portal-server-delta-sable.vercel.app/
//Frontend: npm run dev Backend: npm run start
//https://job-platform-iota-two.vercel.app/