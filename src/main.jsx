import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <App />
      <ToastContainer
        autoClose={3200}
        closeOnClick
        draggable
        newestOnTop
        pauseOnHover
        position="top-right"
        theme="dark"
      />
    </LanguageProvider>
  </StrictMode>,
)
