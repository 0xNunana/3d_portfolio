import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { siteConfig } from '@/lib/data'
import { profile } from '@/lib/content'

export const alt = `${siteConfig.name}: ${profile.headline}. ${profile.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  // A face in the link preview gets noticeably more clicks on LinkedIn / X / Slack than text alone.
  const photo = await readFile(join(process.cwd(), 'public/me.jpg'))
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '80px',
          gap: 64,
          background: '#f9fafb',
          color: '#030712',
          fontFamily: 'sans-serif',
        }}
      >
        <img
          alt=""
          src={photoSrc}
          width={320}
          height={320}
          style={{ borderRadius: 9999, objectFit: 'cover', border: '8px solid white', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', width: 96, height: 8, background: '#FF6452', borderRadius: 4, marginBottom: 32 }} />
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 700 }}>Paul Yao Kudaya</div>
          <div style={{ display: 'flex', fontSize: 32, marginTop: 16, color: '#374151' }}>
            {profile.headline}
          </div>
          <div style={{ display: 'flex', fontSize: 25, marginTop: 32, color: '#6b7280' }}>
            {profile.tagline}
          </div>
        </div>
      </div>
    ),
    size
  )
}
