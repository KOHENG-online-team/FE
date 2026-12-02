import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'flag-icons/css/flag-icons.min.css'
import './index.css'
import App from './app/App.tsx'
import { initSocialLogin } from './shared/lib/socialLogin'
import { initAnalytics } from './shared/lib/analytics'
import { initBackButton } from './shared/lib/backButton'

initAnalytics()
initBackButton()

initSocialLogin().catch((error) => {
  console.error('[SocialLogin] initialize failed', error)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
