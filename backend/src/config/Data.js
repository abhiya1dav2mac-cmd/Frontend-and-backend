const mongoose = require("mongoose")

function connectoDb(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("server connected to database...")
    })
}

module.exports = connectoDb