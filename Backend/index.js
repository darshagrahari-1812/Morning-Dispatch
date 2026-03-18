import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import authRoutes from"./routes/auth.route.js"
import userRoutes from"./routes/user.route.js"
import cookieParser from "cookie-parser"
import postRoutes from"./routes/post.route.js"



dotenv.config()
const app= express()

app.use(express.json())
app.use(cookieParser())
console.log("MONGO_URI =", process.env.MONGO_URI);


mongoose
  .connect(process.env.MONGO_URI)
  .then(()=> {
      console.log("Databse is connected")
  })
    .catch((err)=>{
      console.log(err)
    })

    app.use("/api/auth",authRoutes)
    app.use("/api/user",userRoutes)
    app.use("/api/post",postRoutes) 
//const app= express()

//for allowing json object in req body 
//app.use(express.json())
app.listen(5000,()=>{
    console.log("Server is running on port 5000!")
})

//app.use("/api/auth",authRoutes)
app.use((err,req,res,next)=>{
  const statusCode=err.statusCode||500

  const message=err.message||"internal Server Error"

  res.status(statusCode).json({
    success:false,
    statusCode,
    message,
  })
})
