const { Router } = require("express")
const indexRouter = Router() 


const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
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

module.exports = indexRouter