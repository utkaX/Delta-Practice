import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Joke from './Joke.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Joke />
  </StrictMode>,
)
