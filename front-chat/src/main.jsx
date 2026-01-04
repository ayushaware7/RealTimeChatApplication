import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { ChatProvider } from './context/ChatContext'

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
      <ChatProvider>
        <App></App>
      </ChatProvider>
    </BrowserRouter>
  
)

