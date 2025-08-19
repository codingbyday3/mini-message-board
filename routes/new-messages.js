const { Router } = require("express")
const newRouter = Router() 

newRouter.get("/", (req, res) =>{
    res.render("new-messages")
})

module.exports = newRouter
