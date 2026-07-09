const express = require("express")
const cors = require("cors")
const connectdb = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
const userRouter = require("./routes/user_router")

connectdb();

const app  = express()

app.use(cors())
app.use(express.json())

app.use("/api/users",userRouter)

app.get("/",(req,res)=>{
    res.send("QuickCart Api is running")
})

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`the serer is running on PORT ${PORT}`)
})