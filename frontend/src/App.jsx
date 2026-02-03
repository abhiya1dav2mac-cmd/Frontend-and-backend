import React,{useState} from 'react'
import axios from 'axios'

const App = () => {

  const [book, setbook] = useState([])

  //api ko call kar ka data laga ya data aya ga database sa pura , then ya ha per ham us ko yak card ka ander da ga har data ka lea yak card aya ga 
  axios.get('http://localhost:3000/api/book')
  .then(res=>{
    setbook(res.data.note)
  })

  return (
    <div className='books'>
      {book.map((bok,idx)=>{
        return <div key={idx} className='book'>
          <h2>{bok.bookname}</h2>
          <h3>{bok.author}</h3>
        </div>
      })}
    </div>
  )
}

export default App