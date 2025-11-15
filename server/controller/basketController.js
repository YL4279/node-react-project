const Basket = require("../models/basketSchema")

//getBasket
const getBasket = async (req, res) => {
    const myBasket = await Basket.find({ userId: req.user.id }).lean()

    if (!myBasket)
        return res.status(400).send("No products in basket")
    res.json(myBasket)
}

//addToBasket
const addToBasket = async (req, res) => {
    const { _id, quentity } = req.body

    if (!_id)
        return res.status(400).json({ masssge: "all fileds are required" })

    const basket = await Basket.findOne({ userId: req.user.id })
    if (basket) {


        let products = basket.products
        const existProd = products.find(x => x.productId == _id)

        if (!existProd) {
            products.push({ productId: _id, quentity })
        } else {
            products = products.map(prod => {
                if (prod.productId == _id)
                    if (!quentity)
                        prod.quentity += 1
                return prod
            })

        }
        basket.products = products
        basket.counter++;
        // console.log(basket.counter);
        const upBasket = await basket.save()
        
        
        return res.json({ message: "the product addad in succsefuly👍😁", upBasket })
    }
    const newBasket = await Basket.create({ userId: req.user.id, products: [{ productId: _id, quentity }], counter: 1 })
    res.json({ message: "the product addad in succsefuly👍😁", newBasket })
}

//deleteInBaket
const deleteInBasket = async (req, res) => {
    const { productId, quentity } = req.body

    if (!productId)
        return res.status(400).json({ masssge: "all fileds are required" })


    const basket = await Basket.findOne({ userId: req.user.id })
    if (!basket)
        return res.status(400).send("basket is not exist")

    let { products } = basket
    const existProd = products.find(x => x.productId == productId)
    if (!existProd)
        return res.status(400).send("product is not exist")

    products = products.map(prod => {
        if (prod.productId == productId) {
            if (!quentity)
                quentity == 1
            prod.quentity -= quentity
            basket.counter-=quentity
            //    console.log(quentity);           
        }
        return prod
    })

    products = products.filter(prod => prod.quentity > 0)
    basket.products = products
    const upBasket = await basket.save()
    if (products.length == 0)
        await basket.deleteOne()

    res.json({ message: "the product deleted in succsefuly👍😁", upBasket: upBasket })
}



module.exports = { getBasket, addToBasket, deleteInBasket }