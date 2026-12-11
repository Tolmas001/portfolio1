/**
 * Til bilan bog'liq bo'lmagan ma'lumotlar (havolalar, kontaktlar, texnologiyalar).
 * Matnlar `src/locales/*.json` ichida.
 */

export const CONTACT = {
  phoneDisplay: '+998 88 937 77 97',
  phoneHref: 'tel:+998889377797',
  email: 'urinovtolmas51@gmail.com',
  telegram: 'https://t.me/tolmas_urinov',
};

export const SOCIALS = [
  { id: 'telegram', label: 'Telegram', href: CONTACT.telegram },
  { id: 'github', label: 'GitHub', href: 'https://github.com/Tolmas001' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/tolmas-o-rinov-tohir-o-g-li-b34b04350/' },
] as const;

/** Navigatsiyadagi bo'limlar tartibi: id = section id = i18n kaliti (nav.*) */
export const NAV_SECTIONS = ['home', 'about', 'services', 'experience', 'projects', 'certificates', 'contact'] as const;
export type SectionId = (typeof NAV_SECTIONS)[number];

export type ProjectCategory = 'marketing' | 'ads' | 'web' | 'ai';
export const PROJECT_CATEGORIES: ProjectCategory[] = ['marketing', 'ads', 'web', 'ai'];

export interface Project {
  id: string;
  categories: ProjectCategory[];
  tech: string[];
  live?: string;
  github?: string;
  /** Loyiha rasmi (public/ ichida). Yo'q bo'lsa, generativ muqova ko'rsatiladi. */
  image?: string;
  /** Haqiqiy bo'lmagan namunaviy loyiha bo'lsa true — kartada "Demo loyiha" belgisi chiqadi. */
  demo?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'shop',
    categories: ['web'],
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    live: 'https://shop-frontend-dun.vercel.app/',
    github: 'https://github.com/Tolmas001/shop_frontend',
  },
  {
    id: 'saas',
    categories: ['web', 'ai'],
    tech: ['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'OpenAI API', 'Docker'],
    live: 'https://msw-mocks-w8e9.vercel.app/',
    github: 'https://github.com/Tolmas001/msw-mocks',
  },
  {
    id: 'chat',
    categories: ['web'],
    tech: ['React', 'TypeScript', 'Fastify', 'GraphQL', 'MongoDB', 'Socket.io'],
    live: 'https://frontend1-one-plum.vercel.app/',
    github: 'https://github.com/Tolmas001/socket-io-chat',
  },
];

export interface Certificate {
  name: string;
  issuer: string;
  /** Sertifikat rasmi (public/ ichida). Qo'shilsa, kartada "Ko'rish" modal oynasi paydo bo'ladi. */
  image?: string;
}

export const CERTIFICATES: Certificate[] = [
  { name: 'Google Ads Search', issuer: 'Google' },
  { name: 'Google Ads Shopping', issuer: 'Google' },
  { name: 'Yandex Metrica Specialist', issuer: 'Yandex' },
  { name: 'Yandex Direct', issuer: 'Yandex' },
  { name: 'Fullstack Development', issuer: 'Najot Ta’lim' },
  { name: 'Prompt Engineering', issuer: 'Najot Ta’lim' },
];
