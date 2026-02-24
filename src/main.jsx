import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { JournalProvider } from './context/JournalContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <JournalProvider>
          <App />
        </JournalProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
