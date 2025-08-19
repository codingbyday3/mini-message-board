const express = require("express")
const app = express()
const path = require("node:path")
const indexRouter = require("./routes/index")
const newRouter = require("./routes/form")


app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter)
app.use("/new", newRouter)



const PORT = 3000

app.listen(PORT, (err)=>{
    if(err){
        throw err
    }
    console.log(`Link to your page http://localhost:${PORT}`)
})