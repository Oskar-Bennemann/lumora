import { describe, expect, it } from 'vitest'
import { listenTex } from '../src/content/spoken'
import { isCode, speakable } from '../src/features/speech/text'

describe('Vorlesen', () => {
  it('spricht Abkürzungen und Zeichen aus', () => {
    expect(speakable('z. B. 50 km/h → „schnell“, ca. 3–4 s')).toBe('zum Beispiel 50 Kilometer pro Stunde, dann schnell, circa 3 bis 4 Sekunden')
    expect(speakable('9,81 m/s²')).toBe('9,81 Meter pro Quadratsekunde')
  })
  it('spricht Einheiten, aber keine Indizes als Einheit', () => {
    expect(speakable('Ein Zug mit 5 m Länge und 20 N/m')).toBe('Ein Zug mit 5 Meter Länge und 20 Newton pro Meter')
    expect(speakable('G mal m 1 m 2 durch r hoch 2')).toBe('G mal m 1 m 2 durch r Quadrat')
    expect(speakable('von −1 auf 1, Parallaxe 0,768″')).toBe('von minus 1 auf 1, Parallaxe 0,768 Bogensekunden')
  })
  it('überspringt Quelltext', () => {
    expect(isCode('(0[1-9]|[12]\\d|3[01])\\.(0[1-9]|1[0-2])')).toBe(true)
    expect(isCode('Für den Kurs gilt 1 € = 1,10 $.')).toBe(false)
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
