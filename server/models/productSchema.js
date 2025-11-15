const mongoose=require("mongoose")
const Schema = mongoose.Schema

const productSchema = new Schema(
    {
        productName:{
            type:String,
            require:true,
        },
        Price:{
            type:Number,
            require:true,
        },
        summary:{
            type:String,
            require:true,
            maxLength:100
        },
        image:{
            type:String,
        },
        inventoryStatus:{
            type:String
        },
        rating:{
            type:Number
        },
        descprtion:{
             type:String,
            require:true,
        }
    },{timestamps:true}
)

module.exports=mongoose.model("Product",productSchema)