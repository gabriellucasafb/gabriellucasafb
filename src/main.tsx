import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

const root = document.getElementById('root')!
const app = <App path={location.pathname} />

// Em produção o HTML já vem pronto; no servidor de desenvolvimento, não.
if (import.meta.env.PROD) hydrateRoot(root, app)
else createRoot(root).render(app)
