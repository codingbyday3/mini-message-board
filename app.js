const express = require("express")
const path = require("node:path")
const indexRouter = require("./routes/index")
const newRouter = require("./routes/form")
const expressLayouts = require("express-ejs-layouts")

const app = express()

const assetsPath = path.join(__dirname, "public")
app.use(express.static(assetsPath))

app.use(expressLayouts)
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