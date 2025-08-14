import { useState } from 'react'
import './App.css'
import './ticket.css'
import './genTicket'
import {genTicket,arrSum} from './genTicket'

function App() {
  const [ticket, setTicket] = useState([0,0,0])

  let reGenerate=()=>
  {
    setTicket(genTicket(3))
  }

  return (
    <>
    <h1>Loterry Game</h1>
      <div className='ticket'>
        <span>{ticket[0]}</span>
        <span>{ticket[1]}</span>
        <span>{ticket[2]}</span>
      </div>
      <br></br>
      <button onClick={reGenerate}>Regenerate ticket</button>
      <h1>{arrSum(ticket) ==15 ?"Congrulations":""}</h1>
    </>
  )
}

export default App
