import { ImageResponse } from 'next/og'
import { createElement as el } from 'react'

export function GET() {
  return new ImageResponse(
    el('div', { style: {
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', paddingLeft: 110, backgroundImage: 'linear-gradient(115deg, #111833, #3645bd 65%, #087eaf)', color: 'white'
    } },
      el('div', { style: { fontSize: 164, letterSpacing: -7 } }, 'Ranva'),
      el('div', { style: { fontSize: 64, color: '#a1f8ff' } }, 'by Rainy')
    ), { width: 1200, height: 630 }
  )
}
