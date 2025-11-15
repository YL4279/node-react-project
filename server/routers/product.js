const express = require("express")
const router = express.Router()
const productConrroller = require("../controller/productController")
const veryifyJWT = require("../middleware/verifyJWT")
const veryifyAdmin = require("../middleware/verifyAdmin")

router.get("/",productConrroller.getAllProduct)
router.get("/:id",productConrroller.getProductById)

router.use(veryifyJWT)
router.use(veryifyAdmin)
router.post("/",productConrroller.createProduct)
router.put("/",productConrroller.updateProduct)
router.delete("/:_id",productConrroller.deleteProduct)

module.exports=router
