const express = require("express")
const router = express.Router()
const {registerUser, loginUser} = require("../controllers/user_controller")

router.get("/",(req,res)=>{
    res.send("Router is working")
})

router.post("/register",registerUser)
router.post("/login",loginUser)

module.exports = router
