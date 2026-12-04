export interface NavRouteItem {
  label: string;
  path: string;
}

/**
 * Central configuration for DYPCOEI Incubation Centre branding,
 * clickable footer credit URL, and my-profile.in subdomain deployment.
 *
 * Customize `officialWebsiteUrl` once the official DYPCOEI Incubation Centre
 * domain URL is provided by the client/mentorship team.
 */
export const INCUBATION_CENTRE_CONFIG = {
  creditText: 'Designed by DYPCOEI Incubation Centre',
  officialWebsiteUrl:
    (typeof import.meta !== 'undefined' &&
      import.meta.env &&
      (import.meta.env.VITE_DYPCOEI_IC_URL as string | undefined)) ||
    '',
  programTitle: 'DYPCOEI Incubation Centre Mentorship Program',
  deploymentDomain: 'my-profile.in',
  clientSubdomainExample: 'https://harsh-patil.my-profile.in',
} as const;

export const SITE_BRAND = {
  wordmark: 'Harsh Pramod Patil',
  shortMark: 'HP',
  roleDescriptor: 'Full Stack Developer · Corporate Portfolio',
} as const;

export const SITE_NAVIGATION: NavRouteItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: '3D Studio', path: '/studio-3d' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Certificates', path: '/certificates' },
  { label: 'Experience', path: '/experience' },
  { label: 'Contact', path: '/contact' },
];
