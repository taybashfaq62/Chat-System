import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import mongoose from "mongoose"
import authRoute from "./routes/authRoute.js"
import messageRoute from "./routes/messageRoute.js"
import {app, server} from "./lib/socket.js"

dotenv.config()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:5174"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
  })
)
app.use(express.json({limit: "10mb"}))
app.use(express.urlencoded({extended: true, limit: "10mb"}))
app.use(cookieParser())

app.use("/api/auth", authRoute)
app.use("/api/messages", messageRoute)

app.use((err,req,res,next)=>{
  console.error("Internal Server Error", err.stack)
  res.status(500).json({message: "Something Went Wrong"})
})

const MONGODB_URI = process.env.MONGODB_URI

if(!MONGODB_URI){
  console.log("MONGODB_URI is missing in .env")
  process.exit(1)
}

mongoose.connect(MONGODB_URI).then((conn)=>{
  console.log(`MONGO DB connected Successfully: ${conn.connection.host}`)
  server.listen(PORT, () => {
    console.log("PORT starting on server: ", PORT)
    console.log("Sockets connected with PORT", PORT)
  })
}).catch((error)=>{
  console.log("MONGODB connection Error", error.message)
})


