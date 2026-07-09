const mongoose = require("mongoose");

const connectdb = async() =>{
    try{
        const connect = await mongoose.connect(process.env.MONGO_URI)
        console.log("mongodb is connected")
    }
    catch(error){
        console.error(error)
        process.exit(1)
    }
}

module.exports=connectdb