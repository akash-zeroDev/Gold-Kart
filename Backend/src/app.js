import express from 'express'
import cors from 'cors'
import { router } from './user.route.js'
const app=express()

app.use(express.json({limit:'16kb'}))

app.use(cors({
  origin: 'http://localhost:5173', // replace with your frontend port
  credentials: true
}))


// app.use("/api/user",router)


export {app}