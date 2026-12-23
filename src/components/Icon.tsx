const paths = {
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 14h2m3 0h1m3 0h1m-10 3h2m3 0h1',
  documents: 'M8 3h8l5 5v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v6h6M10 13h7m-7 4h5M3 7v11',
  up: 'M12 20V4m-7 7 7-7 7 7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  building: 'M3 21h18M5 21V4h10v17m0-12h4v12M8 8h.5m3 0h.5M8 12h.5m3 0h.5M9 21v-5h2v5',
  wallet: 'M20 9V7H5a2 2 0 1 1 0-4h12v4M3 5v13q0 2 2 2h15v-4m1-6h-5a3 3 0 0 0 0 6h5zM16 13h.2',
  rupee: 'M5 4h14M5 9h14M6 4h5a5 5 0 0 1 0 10H6l8 7',
  percent: 'M5 19 19 5M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  history: 'M3 4v5h5M3 9a9 9 0 1 1 1 8M12 7v5l3 2',
  shield: 'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5ZM8 12l3 3 5-6',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5M12 7.5v.2',
}

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
