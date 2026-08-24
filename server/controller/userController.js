const User  = require("../models/userSchema")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

//register
const register = async (req,res)=>{
    const {username,password,fullname,email,phone} = req.body

    //בדיקה אם הכניס את כל שדות החובה
    if(!username || !password || !fullname || !email || !phone){
        res.status(400).json({messsge:"all fileds are required"})
    }

    //בדיקה אם קיים משתמש עם אותו שם משתמש
    const foundUser = await User.findOne({username}).lean()
    if(foundUser){
        return res.status(409).json({message:"the username exist"})
    }

    const hashedPwd = await bcrypt.hash(password, 10)

    //יצירת המשתמש
    const createUser= await User.create({username,password:hashedPwd,fullname,email,phone})

    //בדיקה אם המשתמש נוצר
    if(createUser){
        res.status(201).json({message:`username ${username} is created`})
    }
    else{
        res.status(400).json({message:`error in the created of username: ${username}`})
    }

}


//login
const login = async (req,res)=>{
    const {username,password} = req.body

    if(!username ||! password){
        return res.status(400).json({massage:"all filed are reqiured"})
    }

    const foundUser = await User.findOne({username}).lean()

    if(!foundUser || !foundUser.active){
        return res.status(401).json({message:"שם משתמש או סיסמא שגויים"})
    }

    const match = await bcrypt.compare(password,foundUser.password)
    if(!match){
        return res.status(401).json({message:"שם משתמש או סיסמא שגויים"})
    }

    const userObj={
        id:foundUser._id,
        fullname:foundUser.fullname,
        username:foundUser.username,
        email:foundUser.email,
        role:foundUser.roles
    }

    const token = jwt.sign(userObj,process.env.ACCES_TOKEN_SECRET)
    
    res.json({massage:"WELCOME",token:token})
}

module.exports= {register,login}