import mongoose from 'mongoose'
import { User } from './models/user.model.js'

const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise
            .resolve(requestHandler(req, res, next))
            .catch((error) => next(error))
    }
}



const registerUser = asyncHandler(async (req, res) => {

    const { firstName,lastName, email, password, role, phoneNumber, address1, state, city, pincode } = req.body
    let businessName, gstNumber, businessAddress, panNumber
    
    if (role == "vendor") {
        ({ businessName, gstNumber, businessAddress, panNumber } = req.body) //used to assign to the variables while destructuring it 
    }
    if (
        [password, email, firstName,lastName, role, phoneNumber, address1, state, city, pincode].some((field) =>
            typeof field !== "string" || field.trim() === ""
        )
    ) {
        // console.log(password, email, name);

        return res.status(420).json({
            success: false,
            message: "All required fields must be filled"

        });

    }
    if (role == "vendor" && [businessName, gstNumber, businessAddress, panNumber].some((field) => typeof field !== "string" || field.trim() === "")) {
        return res.status(400).json({
            success: false,
            message: "All vendor-specific fields are required"

        })
    }

    const existedUser = await User.findOne({ email }) //If user exist then it will return that user otherwise it returns null
    
    if (existedUser) {
        console.log("Duplicate found")
    }

    const user = await User.create({
        firstName,
        lastName,
        email,
        password,
        role,
        phoneNumber,
        address1,
        state,
        city,
        pincode,
        ...(role === "vendor" && {
            businessName,
            businessAddress,
            gstNumber,
            panNumber
        })
    })

    const createdUser = await User.findById(user._id).select(
        "-password"
    )

    res
        .status(200)
        .json({ createdUser, success: true })

    /* 
    res.send("Data sent successfully");res.send or res.end or res.json can't be send multiple times in one request response cycle me res.send can take objects,arr,html,text,anything res.json only take arr and obj and parse them into jsonres.end() does not take anything and siply closed the reponse but you have to set the res.header() and res.status manually beforing res.end() 
    */
})

const loginUser=asyncHandler(async(req,res)=>{
    const {email,password }=req.body

    if(!email) throw Error("Enter email and password not found")
    
    const user=await User.findOne({email})

    if(!user) throw Error("Email not found! Register first")
    
    if(password!==user.password){
        throw Error("Password is invalid")
    }

    return res
            .status(200)
            .json({
                "message":"User logged in "
            })

})

export { registerUser,loginUser }
