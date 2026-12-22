import type { IconName } from './icons';

// One entry per target. Add a new one only after the vendor has shipped a fix.
export interface Entry {
  target: string;
  icon: IconName | 'openplc';
  area: string;
  status: 'Published' | 'Resolved' | 'Reported';
  facts?: string[];
  note?: string;
  link?: { label: string; href: string };
}

export const research: Entry[] = [
  {
    target: 'OpenPLC Runtime',
    icon: 'openplc',
    area: 'ICS / PLC',
    status: 'Published',
    facts: ['CVE-2026-126088', 'CVSS v4 9.2', 'v3.1 8.1', 'fixed in 4.3.0'],
    link: { label: 'CISA ICSA-26-323-01', href: 'https://www.cisa.gov/news-events/ics-advisories/icsa-26-323-01' },
  },
  {
    target: 'NG911 systems (testbed)',
    icon: 'phone',
    area: 'Emergency services',
    status: 'Reported',
    note: 'DHS-funded research at the iSTAR Lab. Findings and fixes sent to the vendors.',
  },
  {
    target: 'Neon',
    icon: 'neon',
    area: 'Cloud database',
    status: 'Resolved',
    note: 'Listed on my',
    link: { label: 'HackerOne profile', href: 'https://hackerone.com/tr0jan0ne?type=user' },
  },
  {
    target: 'Texas A&M University',
    icon: 'school',
    area: 'Web',
    status: 'Resolved',
    note: 'Reported through the university VDP.',
  },
];
