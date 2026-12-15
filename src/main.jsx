import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import { initializeAnalytics } from './analytics/ga4.js'
import { getModeFromPath } from './app/router.js'
import './styles/data/tokens.css'
import './styles/data/global.css'
import './styles/data/layout.css'
import './styles/data/observatory.css'
import './styles/data/editorial.css'
import './styles/data/analytics.css'
import './styles/psychology/tokens.css'
import './styles/psychology/global.css'
import './styles/psychology/layout.css'
import './styles/psychology/scenes.css'
import './styles/psychology/editorial.css'
import './styles/psychology/analytics.css'
import './styles/transition.css'

document.documentElement.dataset.experience = getModeFromPath()
initializeAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
