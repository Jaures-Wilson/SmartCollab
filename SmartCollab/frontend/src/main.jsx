import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Enable global dark theme by default
try {
  document.documentElement.classList.add('dark');
} catch (e) {
  // ignore if running in non-browser environment
}
