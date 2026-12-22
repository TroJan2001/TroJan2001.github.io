export const skills = [
  {
    name: 'NG911 and VoIP',
    where: 'NG911 testbeds, iSTAR Lab',
    tools: ['SIPp', 'SIPVicious', 'Scapy', 'Ettercap', 'Bettercap', 'Wireshark', 'Nmap', 'Burp Suite', 'Python'],
    text: 'Testing emergency call systems in a lab, then recommending fixes.',
    link: '#projects',
  },
  {
    name: 'Source code and industrial systems',
    where: 'OpenPLC, CVE-2026-126088',
    tools: ['Manual code review', 'Semgrep', 'CodeQL', 'Docker', 'curl', 'Bash'],
    text: 'Reading code to find a bug, then proving it in a local lab, like the race condition in OpenPLC.',
    link: '#research',
  },
  {
    name: 'Web and bug bounty',
    where: 'HackerOne, Intigriti, university VDP',
    tools: ['Burp Suite', 'Caido', 'subfinder', 'httpx', 'Nuclei', 'ffuf', 'Gobuster', 'sqlmap', 'Nikto', 'WPScan', 'Shodan'],
    text: 'Mapping an application, testing it by hand, and writing a report someone can act on.',
    link: '#research',
  },
  {
    name: 'Internal networks and Active Directory',
    where: 'TryHackMe, TAMUctf',
    tools: ['Nmap', 'Nessus', 'Metasploit', 'NetExec', 'Impacket', 'BloodHound', 'Mimikatz', 'LinPEAS / WinPEAS', 'Chisel', 'Ligolo-ng', 'Hashcat', 'Hydra'],
    text: 'From the first foothold to domain admin, on targets I am allowed to attack.',
    link: '#projects',
  },
  {
    name: 'AI security',
    where: 'Guilty until proven benign',
    tools: ['LightGBM', 'scikit-learn', 'LIEF', 'pefile', 'Docker'],
    text: 'Building a malware detector, then seeing what it takes to trick one.',
    link: '/writing/guilty-until-proven-benign/',
  },
  {
    name: 'Software and cloud',
    where: 'ERP platform, AWS VPC',
    tools: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'AWS', 'GitHub Actions', 'Claude Code'],
    text: 'Building production software, with the security designed in.',
    link: '#projects',
  },
];
