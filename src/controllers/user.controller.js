import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import { User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/apiRecponce.js";  
import jwt from "jsonwebtoken"
import mongoose from "mongoose";

const generateAccessTokenAndRefreshToken = async(userId) => {
  try { 
    const user = await User.findById(userId)
   const AccessToken =  user.generateAccessToken()
   const RefreshToken = user.generateRefreshToken()
   console.log("AccessToken" , AccessToken )
   console.log("RefreshToken" , RefreshToken )

   user.refreshToken = RefreshToken
    await user.save()

    return { AccessToken, RefreshToken }
  }  catch(error){
    // console.log("TOKEN GENERATION ERROR:", error)
     throw new ApiError(500, "Something went wrong while generating referesh and access token")
  } 
  
}
                                                   
const registerUser = asyncHandler( async (req, res) => {
    

    const {fullName, email, username, password } = req.body
    // console.log("email: ", email);
    

    if (
        [fullName, email, username, password].some((field) => field?.trim() === "")
    ) {
        throw new ApiError(400, "All fields are required")
    }

    const existedUser = await User.findOne({
        $or: [{ username }, { email }]
    })

    if (existedUser) {
        throw new ApiError(409, "User with email or username already exists")
    }
    // console.log(req.files);

    const avatarLocalPath = req.files?.avatar[0]?.path
    const coverImageLocalPath = req.files?.coverImage[0]?.path;
    

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required")
    }

    //   let coverImageLocalPath;
    // if (req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0) {
    //     coverImageLocalPath = req.files.coverImage[0].path
    // }

    const avatar = await uploadOnCloudinary(avatarLocalPath)
    const coverImage = await uploadOnCloudinary(coverImageLocalPath)

    if (!avatar) {
        throw new ApiError(400, "Avatar file is required")
    }

     const user = await User.create({
        fullName,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        email, 
        password,
        username: username.toLowerCase()
    })
   

 
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user")
    }

    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered Successfully")
    )

} )

  const loginUser = asyncHandler(async(req, res) => {  

      const {username , email , password } = req.body
    //   console.log("REQ BODY:", req.body)

      if(!email || !username){
        throw new ApiError(400, "email and username is required")
      }

      const user =  await User.findOne(
        {
            $or:[{email}, {username}]
        }
      )

    if(!user){
        throw new ApiError(400," user does not exist")
    }
    
    const isPasswordValid = await user.isPasswordValid(password)

      if(! isPasswordValid){
        throw new ApiError(400," password  is  not Valid")
    }
   const {AccessToken, RefreshToken} = await generateAccessTokenAndRefreshToken(user._id)

   const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .cookie("accessToken", AccessToken, options)
    .cookie("refreshToken", RefreshToken, options)
    .json(
        new ApiResponse(
            200, 
            {
                user: loggedInUser, AccessToken, RefreshToken
            },
            "User logged In Successfully"
        )
    )



       

})
export { registerUser ,
         loginUser
     }