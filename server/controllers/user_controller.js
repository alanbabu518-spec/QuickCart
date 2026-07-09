const User = require("../models/users")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const generatetoken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d"
    });
}

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const useremail_exists = await User.findOne({ email });
        const username_exists = await User.findOne({ name })

        if (useremail_exists) {
            return res.status(400).json({
                message: "user already exist"
            })
        }
        if(username_exists){
            return res.status(400).json({
                message:"Username already taken"
            })
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedpassword,
        });

        res.status(201).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            token : generatetoken(user._id)
        })

    } catch (error){
        return res.status(500).json({
            message:error.message,
        })
    }
}

const loginUser = async(req,res) =>{
    const {email,password} = req.body
    const user = await User.findOne({email})

    if(!user){
        return res.status(401).json({
            message:"invalid email or password"
        })
    }

    const isMatch = await bcrypt.compare(password,user.password)

    if(!isMatch){
        return res.status(401).json({
            message:"invalid email or password"
        })
    }

    res.json({
        _id : user._id,
        email : user.email,
        password : user.hashedpassword,
        token : generatetoken(user._id),
    })
}

module.exports = {registerUser,loginUser}

