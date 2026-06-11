const Groq=require("groq-sdk")
const{
    buildBrochurePrompt
}=require("../prompts/brochure.prompt")
const groq=new Groq({
    apiKey:process.env.GROQ_API_KEY
})
exports.generateBrochureContent=async(data)=>{
    const prompt=buildBrochurePrompt(data);
    const completion=
    await groq.chat.completion.create({
        model:"llama-3.3-70b-versatile",
        temperature:0.7,
        messages:[
            {
                role:"user",
                content:prompt
            }
        ]
    })
}
const response=completion.choice[0].message.content;
return JSON.parse(response)