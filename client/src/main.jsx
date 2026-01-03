import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Enquery from './Enquery.jsx'
import 'sweetalert2/src/sweetalert2.scss'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Enquery />
  </StrictMode>,
)
