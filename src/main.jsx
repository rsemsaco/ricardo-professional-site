import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import { initializeAnalytics } from './analytics/ga4.js'
import './styles/tokens.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/observatory.css'
import './styles/editorial.css'
import './styles/analytics.css'

initializeAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
