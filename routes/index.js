const { render } = require("ejs")
const { Router } = require("express")
const indexRouter = Router() 


const messages = [

]

indexRouter.get("/",(req, res)=>{
    res.render("index", {title: "Mini message board", messages: messages})
})

indexRouter.post("/new", (req, res)=>{
    const name = req.body.username
    const text = req.body.message
    messages.push({text: text, user: name, added: new Date()})
    res.redirect("/")
})

indexRouter.get("/details/:id", (req, res)=>{
    const int = parseInt(req.params.id)
    const msg = messages[int]

    if(!msg){
        return res.status(404).send("Message not found")
    }

    res.render("message-details", {title: "Details of your messages", message: msg})
})

module.exports = indexRouter