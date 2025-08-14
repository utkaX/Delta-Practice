import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Board from './Board'
import Todo from './todo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Todo/>
      {/* <Board/> */}

    </>
  )
}

export default App
