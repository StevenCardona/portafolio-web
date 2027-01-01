/* oxlint-disable next/no-img-element -- next/og draws a picture: it does not know next/image */
import type { ReactNode } from 'react';

type SocialImageProps = {
  /** Address `data:` of the picture: behind everything in the home, at the right in a project */
  picture: string;
  isPictureBehind: boolean;
  title: string;
  text: string;
  signature: string;
  colors: { surface: string; accent: string };
};

/** What is seen when a page is shared. Drawn by next/og, which only knows flexbox and inline styles. */
export function SocialImage({ picture, isPictureBehind, title, text, signature, colors }: SocialImageProps): ReactNode {
  const { surface, accent } = colors;
  const longestWord = Math.max(...title.split(' ').map((word) => word.length));
  const titleSize = longestWord > 11 ? 72 : 96;

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', background: surface, fontFamily: 'Archivo' }}>
      {isPictureBehind ? (
        <div style={{ display: 'flex', position: 'absolute', top: 0, left: 0 }}>
          <img src={picture} alt="" width={1200} height={630} />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 1200,
              height: 630,
              background: `linear-gradient(90deg, ${surface} 20%, transparent 85%)`,
            }}
          />
        </div>
      ) : (
        <img
          src={picture}
          alt=""
          width={864}
          height={540}
          style={{ position: 'absolute', top: 90, left: 690, borderRadius: 16 }}
        />
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: isPictureBehind ? 820 : 660,
          padding: '84px 40px 64px 72px',
          color: '#f3eee6',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: titleSize, lineHeight: 1, letterSpacing: '-0.035em' }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 30, fontSize: 38, lineHeight: 1.25, color: accent }}>{text}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28 }}>{signature}</div>
      </div>
    </div>
  );
}
