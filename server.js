// fetching the package
const express = require("express")
const app = express()
const PORT = 3000
const router = require('./router')
// TELL EXPRESS TO PARSE JSON REQ BODIES
// when a POST or PUT request comes in, the body is raw text. 
// This line tells Express to automatically convert that text into a JavaScript object 
// and put it in req.body. 
app.use(express.json())
// BRING ROUTER AND ATTACH IT 
//this tells Express "use all the routes defined in router.js."
//  Without this line, your server wouldn't know about any of your /members routes.
app.use(router)


app.get('/health', (req,res) => {
    res.json({message: ' API is running'})

})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})



