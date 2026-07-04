import mongoose from "mongoose"
import {app} from './app.js'
import dotenv from 'dotenv'
// import { registerUser } from "./user.controller.js"
// connection of database 

dotenv.config({ path: "./.env" });

async function connectDB(){
    try {
        const connection=await mongoose.connect(`${process.env.DB_URL}/${process.env.DB_NAME}`)
        // const connection=await mongoose.connect(`${process.env.DB_URL}/${process.env.DB_NAME}`);
        console.log("Database connected ")
}

    catch (error) {
        console.log("Error while connecting to database ")
        
    }
}

connectDB()
.then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log("Server is running at ",process.env.PORT || 8000)

    })

})


