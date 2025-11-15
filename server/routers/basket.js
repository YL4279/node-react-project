const express = require("express")
const router=express.Router()
const basketController = require("../controller/basketController")
const veryifyJWT = require("../middleware/verifyJWT")

router.use(veryifyJWT)

router.get("/",basketController.getBasket)
router.post("/",basketController.addToBasket)
// router.put("/",basketController.updateBaket)
router.delete("/",basketController.deleteInBasket)

module.exports=router