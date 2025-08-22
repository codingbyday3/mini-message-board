const { Router } = require("express")
const newRouter = Router() 

newRouter.get("/", (req, res) =>{
    res.render("form", {title: "Send a message"})
})

module.exports = newRouter
