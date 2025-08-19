const express = require("express")
const app = express()
const path = require("node:path")

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

const links = [
    {href: "/", name: "Home"},
    {href:"/new", name:"New messages"}
]

app.get("/",(req, res)=>{
    res.render("index")
})

app.get("/new",(req, res)=>{
    res.render("new-messages")
})

const PORT = 3000

app.listen(PORT, (err)=>{
    if(err){
        throw err
    }
    console.log(`Link to your page http://localhost:${PORT}`)
})