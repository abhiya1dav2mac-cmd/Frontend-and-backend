const express = require("express")

const bookModel = require("./models/book.model")

const cors = require("cors")


const run = express()
run.use(cors())
run.use(express.json())


//create a new resource
run.post('/api/book',async(req,res)=>{
   
    const {bookname , author} = req.body

const book = await bookModel.create({
        bookname , author
    })

    res.status(201).json({
        message:"Book data is created",
        book
    })
})

//data ko fetch kar na hai or dakhana hai

run.get('/api/book', async(req,res)=>{

     const note = await bookModel.find()
     res.status(200).json({
        message:"ALL Data....",
        note
     })
})


//data ko delete kar na hai 
run.delete('/api/book/:id', async(req,res)=>{
   
    const id = req.params.id
    await bookModel.findByIdAndDelete(id)
    res.status(204).json({
    message:"data is deleted of this id"
  })
})

//ab hama particular data ko updata karana hoa ga us data ki specific property ko

run.patch('/api/book/:id', async(req,res)=>{
     
      const id  = req.params.id
      const {author} = req.body

     await bookModel.findByIdAndUpdate(id, {author})

     res.status(200).json({
        message:"data is updated"
     })

})

//ab ham data ka sabhi property ko update kar da ga 

run.put('/api/book/:id', async(req,res)=>{
   
    const id = req.params.id
    const {bookname , author} = req.body
  await  bookModel.findByIdAndUpdate(id , {bookname , author})

  res.status(200).json({
    message:"all property are updated in  particular data "
  })


})

module.exports = run