import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'flag-icons/css/flag-icons.min.css'
import './index.css'
import App from './app/App.tsx'
import { initSocialLogin } from './shared/lib/socialLogin'
import { initAnalytics } from './shared/lib/analytics'
import { initBackButton } from './shared/lib/backButton'
import { initI18n } from './shared/lib/i18n'

initAnalytics()
initBackButton()

initSocialLogin().catch((error) => {
  console.error('[SocialLogin] initialize failed', error)
})

// 첫 화면부터 폰 언어로 보이도록 언어를 정한 뒤 렌더
initI18n()
  .catch((error) => {
    console.error('[i18n] initialize failed', error)
  })
  .finally(() => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
