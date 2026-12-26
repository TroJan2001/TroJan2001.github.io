export const site = {
  name: 'Noureddin Lutfi',
  alias: 'Tr0Jan',
  url: 'https://trojan2001.github.io',
  title: 'Noureddin Lutfi (Tr0Jan), offensive security engineer',
  description:
    'Offensive security engineer and vulnerability researcher. Industrial, cloud and open-source security research, and production software.',
  resume: '/Noureddin_Lutfi_Resume.pdf',
  atlas: 'https://trojan2001.github.io/TrojanAtlas/',
  // The code of the GoatCounter account that counts page views, the same one as in TrojanAtlas. Empty means that nothing is counted.
  counter: 'trojan2001',
  links: {
    github: 'https://github.com/TroJan2001',
    hackerone: 'https://hackerone.com/tr0jan0ne?type=user',
    intigriti: 'https://app.intigriti.com/researcher/profile/tr0jan',
    linkedin: 'https://www.linkedin.com/in/noureddin-lutfi',
  },
} as const;

export const nav = [
  { label: 'Research', id: 'research' },
  { label: 'Writing', id: 'writing' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'About', id: 'about' },
] as const;

export const status = [
  ['cve', 'OpenPLC Runtime, CVE-2026-126088'],
  ['advisory', 'CISA ICSA-26-323-01'],
  ['research', 'NG911 security, DHS-funded'],
  ['pipeline', 'more in coordinated disclosure'],
  ['programs', 'HackerOne, Intigriti'],
  ['builds', 'Java, Spring Boot, React, TypeScript'],
  ['degree', 'M.S., Texas A&M, class of 2027'],
] as const;
