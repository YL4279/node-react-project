const Product = require("../models/productSchema")

//getAllProduct
const getAllProduct = async (req, res) => {

    const porducts = await Product.find().lean()
    res.json(porducts)
}

//createProduct
const createProduct = async (req, res) => {

    const { productName, Price, summary, image,inventoryStatus,rating,descprtion } = req.body

    if (!productName || !Price || !image || !summary || !descprtion)
        return res.status(400).json({ masssge: "all fileds are required" })

    const newPorduct = await Product.create({ productName, Price, summary, image,inventoryStatus,rating ,descprtion})
    res.json({ pruduct: newPorduct, massage: "the product created " })
}

// getProductById
const getProductById = async (req, res) => {
    const { id } = req.params

    const product = await Product.findById(id).lean()
    if (!product)
        return res.status(400).send("id is not exist")

    res.json(product)
}

//updateProduct
const updateProduct = async (req, res) => {

    const { _id,productName, Price,summary, image ,inventoryStatus,rating,descprtion} = req.body

    if (!_id )//|| !productName || !Price || !descprtion
        return res.status(400).json({ masssge: "id is required" })

    const product = await Product.findById(_id)

    if(!product)
        return res.status(400).send("product is not exist") 

    product._id=_id
    product.productName=productName
    product.Price=Price
    product.summary=summary
    product.image=image
    product.inventoryStatus=inventoryStatus
    product.rating=rating
    product.descprtion=descprtion

    const upProduct = await product.save()
    res.json(upProduct)
}

//deleteProduct
const deleteProduct = async(req,res)=>{
    const {_id} = req.params

    const product = await Product.findById(_id)
    if (!product)
        return res.status(400).send("id is not exist")

    await product.deleteOne()
    res.send(`the obj ${_id} delete succsefelly`)
}
module.exports = { getAllProduct, createProduct, getProductById,updateProduct,deleteProduct }