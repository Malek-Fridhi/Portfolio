import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#161B22',
            color: '#E6EDF3',
            border: '1px solid #21262D',
            fontFamily: 'DM Sans, sans-serif',
          },
          success: { iconTheme: { primary: '#00F5A0', secondary: '#080C10' } },
          error:   { iconTheme: { primary: '#FF6B6B', secondary: '#080C10' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)
