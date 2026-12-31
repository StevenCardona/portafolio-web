import { siGithub, siWhatsapp } from 'simple-icons';

const brandPaths = {
  github: siGithub.path,
  whatsapp: siWhatsapp.path,
  // Simple Icons does not include LinkedIn
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z',
};

type BrandIconProps = {
  brand: keyof typeof brandPaths;
};

export function BrandIcon({ brand }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brandPaths[brand]} />
    </svg>
  );
}
