const router=require("express").Router()
const {
    generateBrochure
}=require("../controllers/brochure.controller")
router.post(
    "/generate",
    generateBrochure
)
module.exports=router