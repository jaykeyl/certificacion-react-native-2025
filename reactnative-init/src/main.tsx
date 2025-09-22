import { StrictMode } from 'react' // pantalla negra con los errores, si no estuviera aca serai la pantalla blanca
import { createRoot } from 'react-dom/client' // injecta todo el codigo que le digo
import './index.css'
import App from './App.tsx'
//uncomment to see eventlist homework
// import App from '../practice_exercises/02-react/EventHW'   

createRoot(document.getElementById('tati')!).render( // vas a injectar too el following code en el lugar donde este root (index.html) osea dentro de esa etiqueta
  <StrictMode>
    <App />
  </StrictMode>,
)
