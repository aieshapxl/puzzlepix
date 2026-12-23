import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MyCameraProvider } from './context/MyCamera.jsx'

createRoot(document.getElementById('root')).render(
  <MyCameraProvider>
    <App />
  </MyCameraProvider>,
)
