import { renderToString } from 'react-dom/server'
import { App } from './App'
import { url } from './lib/url'
import { ConstructionPage, type Locale } from './pages/ConstructionPage'

export { pages } from './content/pages'
export { base, isPreview } from './lib/url'
export { llmsFullTxt, llmsTxt, origin, paths, sitemap, structuredData } from './seo'

export const render = (path: string) => renderToString(<App path={url(path)} />)

export const renderConstruction = (locale: Locale) => renderToString(<ConstructionPage locale={locale} />)
