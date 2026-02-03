const run = require("./src/app")
const connectoDb = require("./src/config/Data.js")


require("dotenv").config()

connectoDb()

run.listen(3000, ()=>{
    console.log("server is start....")
})