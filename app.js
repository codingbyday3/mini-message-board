const express = require("express")
const app = express()
const path = require("node:path")

const links = [
    {href: "/", name: "Home"},
    {href:"/new", name:"New messages"}
]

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


app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")



app.get("/",(req, res)=>{
    res.render("index", {title: "Mini message board", messages: messages})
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