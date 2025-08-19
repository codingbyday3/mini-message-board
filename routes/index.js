const { Router } = require("express")
const inderRouter = Router() 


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

inderRouter.get("/",(req, res)=>{
    res.render("index", {title: "Mini message board", messages: messages})
})

module.exports = inderRouter