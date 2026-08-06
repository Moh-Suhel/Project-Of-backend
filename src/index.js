// require('dotenv').config({path: './env'})
import dotenv from "dotenv"
import connectDB from "./db/index.js";
import {app} from './app.js'


dotenv.config({
    path: './.env'
})


connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(` Server is running at port : ${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
})



 
// import express from "express"
// import connectDB from "./db";
// const app = express()

// (  async () => {
//     try{
//         await mongoose.connect(`${process.env.
//             MONGODB_URL}/${DB_NAME}`)
//             app.on("error", (error) => {
//                 console.log("ERROR: ", error);
//                 throw error
//             })

//             app.listen(process.env.PORT, () => {
//                 console.log("ERROR: ", error);
//                 throw error
//             })
//     } catch (error) { 
//         console.error("ERROR: ", error)
//         throw err
//     }
// }

// )()
// get user details from frontend
    // validation - not empty
    // check if user already exists: username, email
    // check for images, check for avatar
    // upload them to cloudinary, avatar
    // create user object - create entry in db
    // remove password and refresh token field from response
    // check for user creation                                                                                                                       
    // return res