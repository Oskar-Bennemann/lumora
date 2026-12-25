/** Einheitlicher Liniensatz, 24er-Raster, 1,8 Strichstärke. */
const P: Record<string, string> = {
  home: 'M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  cards: 'M4 8h12v12H4zM8 8V4h12v12h-4',
  target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4.5 4.5',
  person: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
  star: 'M12 4l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z',
  note: 'M6 3h9l4 4v14H6zM9 11h7M9 15h7',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  right: 'M9 5l7 7-7 7', left: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  play: 'M7 4.5l12 7.5-12 7.5z', pause: 'M8 5v14M16 5v14', reset: 'M5 5v5h5M5.5 10a7.5 7.5 0 111 7',
  sound: 'M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11',
  back: 'M11 6l-7 6 7 6zM20 6l-7 6 7 6z', forward: 'M13 6l7 6-7 6zM4 6l7 6-7 6z',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3.5 2',
  bookmark: 'M6 3h12v18l-6-4.5L6 21z', bulb: 'M9 18h6M10 21h4M8.5 15a6 6 0 117 0V16h-7z',
  alert: 'M12 4l9 16H3zM12 10v4M12 17v.1', book: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',
  bio: 'M8 3c0 6 8 6 8 12v6M16 3c0 6-8 6-8 12v6M9 6h6M9 18h6M10 12h4',
  che: 'M9 3h6M10 3v6l-5 10a1.5 1.5 0 001.5 2h11a1.5 1.5 0 001.5-2L14 9V3M7.5 15h9',
  phy: 'M12 11a1 1 0 100 2 1 1 0 000-2zM12 8c5.5 0 9.5 1.8 9.5 4s-4 4-9.5 4-9.5-1.8-9.5-4 4-4 9.5-4zM8.5 10c2.8-4.7 6.3-7.3 8.2-6.2s1.5 5.5-1.2 10.2-6.3 7.3-8.2 6.2S5.8 14.7 8.5 10z',
  mat: 'M4 20V4M4 14h16M4 14c3-12 6-12 8 0s5 6 8-6',
  deu: 'M5 19L10.5 5h1L17 19M7 14h8M20 19v-7', eng: 'M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5',
  lat: 'M4 20h16M5 17h14M7 17V9M12 17V9M17 17V9M4 9h16l-8-5z', ges: 'M7 3h10M7 21h10M8 3c0 5 3 6 4 9-1 3-4 4-4 9M16 3c0 5-3 6-4 9 1 3 4 4 4 9',
  geo: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9S9 6 12 3z',
  grw: 'M12 4v16M8 20h8M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', inf: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  spo: 'M13 4a1.5 1.5 0 100 .1M6 20l4-5-2-4 5-3 3 4h4M10 15l4 2v4',
}
export function Icon({ n, size = 22, fill }: { n: string; size?: number; fill?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}>
      <path d={P[n] ?? P.book} />
    </svg>
  )
}
