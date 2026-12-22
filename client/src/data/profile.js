/**
 * Personal details & headline content.
 * Edit here — every section reads from these data files.
 */
export const CAREER_START = new Date(2024, 5, 1); // June 2024 (TCS)

/** Years of experience computed from the real start date, rounded down to the nearest half year. */
export function experienceYears(now = new Date()) {
  const months = (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth());
  return Math.floor((Math.max(0, months) / 12) * 2) / 2;
}

export const profile = {
  name: 'Shyam Rajendra Wasankar',
  shortName: 'Shyam Wasankar',
  initials: 'SW',
  eyebrow: 'Aspiring Site Reliability Engineer',
  headline: 'Build. Monitor. Scale.',
  subheadline: 'Engineering Reliable Systems for a Better Tomorrow.',
  title: 'Application Support & Maintenance Engineer',
  aspiration: 'Aspiring SRE & DevOps Engineer',
  intro:
    "I'm an Application Support & Maintenance Engineer at Tata Consultancy Services, passionate about production reliability, application monitoring, incident management, and modern cloud technologies. I enjoy troubleshooting complex production issues and continuously expanding my knowledge of Site Reliability Engineering and DevOps.",
  company: 'Tata Consultancy Services',
  client: 'US-based industrial e-commerce client',
  location: 'Buldhana / Pune, Maharashtra, India',
  email: 'shyam.wasankar2602@gmail.com',
  phone: '+91 9503872129',
  phoneHref: 'tel:+919503872129',
  linkedin: 'https://www.linkedin.com/in/shyam-wasankar',
  linkedinLabel: 'linkedin.com/in/shyam-wasankar',
  // Replace client/public/Shyam_Wasankar_Resume.pdf with your latest resume (keep the file name).
  resume: `${import.meta.env.BASE_URL}Shyam_Wasankar_Resume.pdf`,
  // Hero photo lives in client/public/assets/ (portrait.jpg + portrait.webp). Set to null to show the SW monogram.
  // While null, the hero shows the SW monogram composition instead of a photo.
  portrait: 'assets/portrait.jpg',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Professional highlights — self-reported figures from the resume (not live metrics).
 * `value: 'auto'` = years computed from CAREER_START so it never goes stale.
 */
export const highlights = [
  { icon: 'BriefcaseBusiness', value: 'auto', suffix: '+', label: 'Years Experience' },
  { icon: 'LifeBuoy', value: 100, suffix: '+', label: 'Incidents Resolved' },
  { icon: 'ShieldCheck', value: 99.9, decimals: 1, suffix: '%+', label: 'Target Availability' },
  { icon: 'Clock3', text: '24/7', label: 'Production Support' },
];

export const about = {
  heading: 'Building Reliable Systems for a Better Tomorrow.',
  paragraphs: [
    "I'm an Application Support & Maintenance Engineer at Tata Consultancy Services, supporting a US-based industrial e-commerce client.",
    'My experience includes production monitoring, incident management, troubleshooting, root cause analysis, application maintenance, and collaborating with cross-functional teams to maintain application reliability.',
    "I'm passionate about Site Reliability Engineering, cloud technologies, containerization, automation, and modern DevOps practices.",
  ],
  focus: [
    { icon: 'Gauge', title: 'Site Reliability Engineering', text: 'SLIs, SLOs, error budgets and the habits that keep services dependable.' },
    { icon: 'Cloud', title: 'Cloud Technologies', text: 'AWS fundamentals, containers and orchestration with Docker & Kubernetes.' },
    { icon: 'Activity', title: 'Observability & Monitoring', text: 'Logs, metrics and alerts with Datadog, Splunk and Akamai.' },
    { icon: 'Siren', title: 'Incident Management', text: 'Triage, root cause analysis and calm, methodical service restoration.' },
  ],
};
