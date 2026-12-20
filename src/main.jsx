import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Portafolio from './Portafolio.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Portafolio  />
  </StrictMode>,
)
