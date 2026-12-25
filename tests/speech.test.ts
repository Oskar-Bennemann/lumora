import { describe, expect, it } from 'vitest'
import { listenTex } from '../src/content/spoken'
import { langOf, pieces, speakable, voicesFor } from '../src/features/speech/text'

describe('Vorlesen', () => {
  it('spricht Abkürzungen und Zeichen aus', () => {
    expect(speakable('z. B. 50 km/h → „schnell“, ca. 3–4 s')).toBe('zum Beispiel 50 Kilometer pro Stunde, dann schnell, circa 3 bis 4 s')
    expect(speakable('9,81 m/s²')).toBe('9,81 Meter pro Quadratsekunde')
  })
  it('zerlegt in Sätze, aber nicht an Ordnungszahlen', () => {
    expect(pieces('Im 19. Jahrhundert begann es. Dann kam der 3. Oktober.')).toEqual(['Im 19. Jahrhundert begann es.', 'Dann kam der 3. Oktober.'])
    expect(pieces('Im if-Satz steht kein would: If I had time, I would help you.')).toEqual(['Im if-Satz steht kein would:', 'If I had time, I would help you.'])
    const long = pieces('Wort '.repeat(200) + 'Ende.')
    expect(Math.max(...long.map((x) => x.length))).toBeLessThanOrEqual(201)
    expect(long.join(' ').split(' ').length).toBe(201)
  })
  it('erkennt englische Sätze, wechselt aber nicht wegen einzelner Wörter', () => {
    expect(langOf('If I had known that, I would have called you.')).toBe('en')
    expect(langOf('Das Gerund steht nach enjoy und avoid.')).toBe('de')
    expect(langOf('Gerund')).toBe('de')
  })
  it('bevorzugt natürliche Stimmen', () => {
    const v = (name: string, lang = 'de-DE') => ({ name, lang, voiceURI: name })
    expect(voicesFor([v('Eddy (Deutsch)'), v('Anna'), v('Petra (Premium)'), v('Daniel', 'en-GB')], 'de').map((x) => x.name)).toEqual(['Petra (Premium)', 'Anna', 'Eddy (Deutsch)'])
  })
  it('spricht Formeln natürlich', () => {
    expect(listenTex('A=\\tfrac12\\cdot b\\cdot c\\cdot\\sin\\alpha')).toBe('A gleich ein halb mal b mal c mal Sinus Alpha')
    expect(listenTex('\\frac{a}{\\sin\\alpha}')).toBe('a durch Sinus Alpha')
    expect(listenTex('\\frac{a+b}{c}')).toMatch(/Ende des Bruchs$/)
    expect(listenTex('\\mathrm{HCl + NaOH \\rightarrow NaCl + H_2O}')).toBe('HCl plus NaOH reagiert zu NaCl plus H 2 O')
    expect(listenTex('\\mathrm{H_3O^+ + OH^-}')).toBe('H 3 O positiv plus OH negativ')
    expect(listenTex('\\mathrm{Ca^{2+}}')).toBe('Ca zweifach positiv')
  })
})
