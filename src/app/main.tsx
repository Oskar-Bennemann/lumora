import { createRoot } from 'react-dom/client'
import 'katex/dist/katex.min.css'
import '../design-system/tokens.css'
import '../design-system/base.css'
import { hydrate, get } from '../storage/store'
import { applyAppearance } from './appearance'
import { registerSW } from './pwa'
import { App } from './App'

const root = createRoot(document.getElementById('root')!)
void hydrate().then(() => {
  applyAppearance(get('set:theme') ?? 'auto', get('set:scale') ?? 1)
  root.render(<App />)
})
if (import.meta.env.PROD) registerSW()
