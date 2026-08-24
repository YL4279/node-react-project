const mongoose = require("mongoose")
const Schema = mongoose.Schema

const basketSchema = new Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            // required:true,
            ref: "User"
        },

        products: [{  
            productId:{
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "Product"
             },
            quentity:{
            type: Number,
            default:1
        }}],
        counter:{//משתנה המשמש לספירת במוצרים סה"כ
            type:Number,
            default:0
        }
               
    }, { timestamps: true }
)

module.exports = mongoose.model("Basket", basketSchema)