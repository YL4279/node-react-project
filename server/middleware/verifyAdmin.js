
const verifyAdmin = (req,res,next) =>{
    if(req.user?.role!="Admin")
        return res.status(401).send("user is Unauthorized!")

    next()
}

module.exports = verifyAdmin