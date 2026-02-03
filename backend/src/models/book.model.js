const mongoose = require("mongoose")

const bookSchema = new mongoose.Schema({
    bookname:String,
    author:String
})

const bookModel = mongoose.model("book", bookSchema)

module.exports = bookModel