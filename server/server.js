require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions =require("./config/corsOptions")
const mongoose = require("mongoose")
const connectDB = require("./config/DBconn")

const app=express()
PORT = process.env.PORT || 2005

connectDB()
app.use(express.static("public"))
app.use(cors(corsOptions))
app.use(express.json())

app.use("/api/user", require("./routers/user"))
app.use("/api/product",require("./routers/product"))
app.use("/api/basket",require("./routers/basket"))

mongoose.connection.once('open',()=>{
    console.log("Connected to MongoDB");
    app.listen(PORT , ()=>{
        console.log(`The server running in PORT: ${PORT}`);
    })

})
mongoose.connection.on('error', err =>{
    console.log("not connected to mongoDB\n"+err);
})
