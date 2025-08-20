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
    console.log(messages[int])
    res.render("message-details", {title: "Details of your messages", message: messages[int]})
})

module.exports = indexRouter