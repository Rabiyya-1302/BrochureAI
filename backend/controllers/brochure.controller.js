const {
    generateBrochureContent
}=require("../services/groq.service")
exports.generateBrochure=async(
    req,
    res
)=>{
    try{
     const result=await generateBrochureContent(req.body)
     res.status(200).json(result)
    }
    catch(error){
        console.error(error)
        res.status(500).json({
            message:" Brochure generation failed"
        })

    }
}