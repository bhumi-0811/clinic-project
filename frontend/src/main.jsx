import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { DoctorAuthProvider } from './context/DoctorAuthContext.jsx'
import './i18n/index.js'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <DoctorAuthProvider>
          <App />
        </DoctorAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
