import { createRoot, hydrateRoot } from 'react-dom/client'
import { ConstructionPage, type Locale } from './pages/ConstructionPage'
import './styles.css'

const locale = document.documentElement.lang as Locale

// O vercel.json manda para /en/ quem navega em inglês e ainda não passou por aqui.
document.cookie = `lang=${locale.slice(0, 2)}; path=/; max-age=31536000; samesite=lax`

const root = document.getElementById('root')!
const page = <ConstructionPage locale={locale} />

if (import.meta.env.PROD) hydrateRoot(root, page)
else createRoot(root).render(page)
