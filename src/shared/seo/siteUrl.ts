/** Public address of the site: the only environment variable (delivery/deployment.md §2). */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3004');
