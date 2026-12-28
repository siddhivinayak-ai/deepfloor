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
    // Verified direct contact channels.
    email: 'deepfloor@gmail.com',
    // Verified LinkedIn company page.
    linkedinUrl: 'https://www.linkedin.com/company/deepfloor/',
    // Set to a verified scheduling URL if applicable.
    schedulingUrl: null,
  },
  founder: {
    name: 'Siddhivinayak Waghmode',
    role: 'Founder',
    linkedinUrl: 'https://www.linkedin.com/in/siddhivinayak-waghmode-641b6b241/',
    photoPath: '/images/founder.jpg',
  },
};
