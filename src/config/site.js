/**
 * Centralized site and contact configuration for DeepFloor.
 *
 * Replace placeholder values below once verified company contact details
 * are available. No unverified email addresses, URLs, or claims should be
 * hardcoded inside UI components.
 */

export const SITE_CONFIG = {
  companyName: 'DeepFloor',
  tagline: 'Intelligence for the next generation of manufacturing.',
  positioning: 'Agentic AI for Manufacturing.',
  vision: 'Building the intelligence layer for autonomous manufacturing.',
  stageLabel: 'Early-stage industrial technology venture',
  navLinks: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'intelligence', label: 'Intelligence', href: '#intelligence' },
    { id: 'vision', label: 'Vision', href: '#vision' },
  ],
  contact: {
    // Set to a verified email string (e.g. 'hello@yourdomain.com') to enable direct mailto actions.
    email: null,
    emailPlaceholder: 'hello@<verified-domain>',
    // Set to a verified LinkedIn company URL once live.
    linkedinUrl: null,
    linkedinPlaceholder: 'linkedin.com/company/<verified-handle>',
    // Set to a verified scheduling URL if applicable.
    schedulingUrl: null,
  },
};
