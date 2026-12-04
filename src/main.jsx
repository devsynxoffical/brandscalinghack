import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { registerWebMcpTools } from './agent/webmcp.js'

// Expose read-only WebMCP tools to in-browser AI agents as soon as the page loads
registerWebMcpTools()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
