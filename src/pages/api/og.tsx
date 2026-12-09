import { ImageResponse } from 'next/og'
import {
  OgFrame,
  OgPill,
  loadOgFonts,
  ogColors,
  ogSize,
} from '../../components/og/OgLayout'
import { site } from '../../data/site'
import type { NextApiRequest, NextApiResponse } from 'next'

/**
 * The general Open Graph image of the site.
 */
export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse,
) {
  const image = new ImageResponse(
    <OgFrame>
      <OgPill>Conference</OgPill>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          gap: 36,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 104,
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
          }}
        >
          <span>Tech Conf</span>
          <span>South Tyrol</span>
        </div>
        {/* Satori removes the spaces at the edges of a text, so the spaces
            are part of the texts next to the bold words. */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 36,
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
            whiteSpace: 'pre',
          }}
        >
          <div style={{ display: 'flex' }}>
            <span style={{ fontWeight: 600 }}>Maybe coming in the future.</span>
          </div>
          <span>If you are interested, get in touch with us.</span>
        </div>
        <span style={{ fontSize: 26, color: ogColors.slateMuted }}>
          {site.website}
        </span>
      </div>
    </OgFrame>,
    {
      ...ogSize,
      fonts: await loadOgFonts(requestOrigin(request)),
    },
  )

  response.status(image.status)
  image.headers.forEach((value, key) => {
    response.setHeader(key, value)
  })
  response.send(Buffer.from(await image.arrayBuffer()))
}

/**
 * The origin of the request, which also serves the font files.
 */
function requestOrigin(request: NextApiRequest) {
  const forwardedProto = request.headers['x-forwarded-proto']
  const protocol =
    (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)
      ?.split(',')[0]
      ?.trim() ?? 'http'
  return `${protocol}://${request.headers.host ?? 'localhost'}`
}
