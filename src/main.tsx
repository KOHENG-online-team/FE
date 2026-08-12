import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initSocialLogin } from './lib/socialLogin'

initSocialLogin().catch((error) => {
  console.error('[SocialLogin] initialize failed', error)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
