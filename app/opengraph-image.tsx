import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site/content';

export const alt = 'Raijuu AI | AI Automation, Web Development and Funnels';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0b0d10',
          color: '#f2f3ee',
          padding: '64px 72px',
          position: 'relative',
          backgroundImage:
            'linear-gradient(to right, rgba(242,243,238,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,243,238,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            backgroundColor: '#FFD60A',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: '-120px',
            right: '-120px',
            width: '440px',
            height: '440px',
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(255,214,10,0.16) 0%, rgba(255,214,10,0.03) 45%, rgba(11,13,16,0) 72%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 18px',
              borderRadius: '9999px',
              backgroundColor: '#13161b',
              border: '1px solid rgba(242,243,238,0.16)',
              fontSize: '18px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#f2f3ee',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '9999px',
                backgroundColor: '#FFD60A',
              }}
            />
            <span>Live in 14 days</span>
          </div>

          <div
            style={{
              fontSize: '20px',
              color: '#9ea39e',
              letterSpacing: '0.04em',
            }}
          >
            {new URL(SITE.url).host}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '980px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: '132px',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '-0.05em',
              color: '#f2f3ee',
            }}
          >
            <span>Raijuu</span>
            <span style={{ color: '#FFD60A' }}>.</span>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '34px',
              fontWeight: 600,
              color: '#FFD60A',
              letterSpacing: '-0.01em',
            }}
          >
            AI Automation · Web Development · Funnels
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#9ea39e',
              maxWidth: '820px',
            }}
          >
            Every lead, answered. Websites, funnels, and workflows that reply, book, and follow up while you work.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(242,243,238,0.14)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#9ea39e',
          }}
        >
          <div style={{ display: 'flex', gap: '28px' }}>
            <span>Websites from ₱12,000</span>
            <span>Care plan ₱999/mo</span>
          </div>
          <div style={{ color: '#f2f3ee', fontWeight: 600 }}>hello@raijuu.ai</div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
