export interface ResumeProject {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  problemSolved?: string;
  stack: string[];
  highlight: string;
}

export interface LiveProject {
  id: string;
  title: string;
  category: string;
  description: string;
  problemSolved?: string;
  year?: string;
  url: string;
  image: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  url?: string;
  points: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  deliverables: string[];
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Shravan Phutane',
    firstName: 'Shravan',
    monogram: 'SP',
    role: 'MERN Stack Developer · UI/UX Designer',
    tagline: 'Concept to Deployment',
    heroDescription:
      'I build modern, scalable, and high-performance websites and web applications using the MERN stack, Next.js, WordPress, Shopify, and Framer—backed by strong UI/UX, technical SEO, and AI-powered workflows.',
    availability: 'Available for Projects',
    location: 'Mumbai & Virar, India',
    timezone: 'IST · UTC+5:30',
    experience: 'Dec 2023 – Present · Full Stack',
    aboutLead:
      'I specialize in building modern, scalable, and high-performance websites and web applications from concept to deployment.',
    aboutBody:
      'Based in Mumbai & Virar, I’m also the Co-Founder of PSMcodes, a web agency crafting high-converting digital products. My expertise spans full-stack MERN development, Next.js, WordPress, Shopify, and Framer—paired with strong UI/UX design, database management, technical SEO, and AI-powered workflows.',
    metrics: [
      { value: '2023–26', label: 'Industry Experience' },
      { value: '20+', label: 'Happy Clients' },
      { value: '50+', label: 'Projects Delivered' },
    ],
  },

  capabilities: [
    { index: '01', label: 'MERN Stack & Next.js' },
    { index: '02', label: 'UI/UX & Framer' },
    { index: '03', label: 'WordPress & Shopify' },
    { index: '04', label: 'Technical SEO & AI' },
  ],

  navItems: [
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SERVICES', href: '#services' },
    { label: 'CONTACT', href: '#contact' },
  ],

  experience: [
    {
      id: 'psmcodes',
      company: 'PSMcodes',
      role: 'Co-Founder · Web Agency & Full-Stack Lead',
      period: 'Present',
      current: true,
      url: 'https://psmcodes.in/',
      points: [
        'Co-founded PSMcodes, delivering conversion-oriented websites, MERN/Next.js apps, and technical SEO.',
        'Leading UI/UX architecture, client strategy, and end-to-end production deployments.',
      ],
    },
    {
      id: 'growth-monks',
      company: 'The Growth Monks',
      role: 'Full Stack Web Developer & UI/UX',
      period: 'Jan 2026 – Present',
      current: true,
      points: [
        'Building full-stack web applications and responsive, interactive interfaces from concept to deployment.',
        'Designing user-centered UI/UX flows focused on engagement, performance, and retention.',
      ],
    },
    {
      id: 'beyond-the-click',
      company: 'Beyond The Click',
      role: 'Front-End Web Developer, UI/UX & WordPress',
      period: 'Jan 2025 – Jan 2026',
      points: [
        'Built responsive, interactive front-end and WordPress websites with seamless user experiences.',
        'Designed engaging UI/UX across diverse industry websites to boost user retention.',
      ],
    },
    {
      id: 'design-blast',
      company: 'Design Blast',
      role: 'Front-End Web Developer, UI/UX & WordPress',
      period: 'Dec 2023 – Dec 2024',
      points: [
        'Delivered front-end solutions with responsive design, interactive UI, and effective user flows.',
        'Designed UI/UX for websites across industries, focusing on user engagement and retention.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      id: 'bca',
      institution: 'Bachelor of Computer Application (BCA)',
      credential: 'Undergraduate Degree',
      detail: 'Computer applications, software engineering fundamentals, and web development.',
    },
  ] as EducationItem[],

  skillCategories: [
    {
      id: 'frontend',
      index: '01',
      title: 'Frontend & Motion',
      summary: 'Responsive, high-performance interfaces engineered with modern frameworks and smooth motion.',
      items: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'GSAP', 'HTML5 / CSS3', 'jQuery'],
    },
    {
      id: 'backend',
      index: '02',
      title: 'Backend & Databases',
      summary: 'Scalable REST APIs, authentication, role-based access, and structured database management.',
      items: ['Node.js', 'Express.js', 'MongoDB', 'MERN Stack', 'PHP', 'MySQL', 'Supabase', 'Firebase / Firestore'],
    },
    {
      id: 'cms',
      index: '03',
      title: 'CMS & E-Commerce',
      summary: 'Custom themes, storefront architecture, and manageable platforms tailored for business growth.',
      items: ['WordPress', 'Elementor', 'Shopify', 'Shopify Liquid'],
    },
    {
      id: 'design',
      index: '04',
      title: 'UI/UX & 3D Design',
      summary: 'User-focused interfaces, interactive prototypes, and modern visual systems.',
      items: ['UI / UX Design', 'Figma', 'Framer', 'Spline'],
    },
    {
      id: 'seo-ai',
      index: '05',
      title: 'Technical SEO & AI Workflows',
      summary: 'Search-ready architecture paired with AI-assisted engineering for rapid, clean delivery.',
      items: ['Technical SEO', 'AI Prompting', 'All AI Agents', 'Performance Optimization'],
    },
    {
      id: 'deploy',
      index: '06',
      title: 'DevOps, Hosting & Tools',
      summary: 'End-to-end deployment, version control, and production hosting pipelines.',
      items: ['Visual Studio', 'GitHub', 'Vercel', 'Netlify', 'Render', 'Hostinger', 'GoDaddy', 'Hiox'],
    },
  ] as SkillCategory[],

  resumeProjects: [] as ResumeProject[],

  liveProjects: [
    {
      id: 'the-growth-monks',
      title: 'The Growth Monks — Growth Agency',
      category: 'Agency Website · Performance & AI',
      year: '2026',
      description:
        'Agency website for The Growth Monks showcasing performance marketing, websites, branding, content, and AI automation services.',
      problemSolved:
        'Replaced a static service pitch with a fast, conversion-focused agency presence that clearly communicates growth KPIs and captures inbound leads.',
      url: 'https://thegrowthmonks.com/',
      image: '/assets/about-studio.webp',
      tags: ['React', 'Vite', 'Tailwind CSS', 'Motion / GSAP'],
    },
    {
      id: 'bricksbazar',
      title: 'BricksBazar — Real Estate & Construction',
      category: 'Multi-City Marketplace · Next.js',
      year: '2026',
      description:
        'Real estate and construction marketplace for discovering verified properties, luxury villas, apartments, plots, agents, and construction materials across 5 major Indian cities.',
      problemSolved:
        'Unified fragmented property discovery and construction material sourcing into one searchable, multi-city marketplace with structured listings.',
      url: 'https://bricksbazar.vercel.app/',
      image: '/assets/project-realestate.webp',
      tags: ['Next.js', 'React', 'Tailwind CSS', 'Marketplace'],
    },
    {
      id: 'mayur99',
      title: '99 Homes — Vasai-Virar Real Estate',
      category: 'Full-Stack Property Platform · Next.js',
      year: '2026',
      description:
        'Local real estate agency and verified property listing platform focused on residential homes in the Vasai-Virar region.',
      problemSolved:
        'Made local property browsing fast and trustworthy for homebuyers through verified listings, clean filtering, and direct inquiry flows.',
      url: 'https://mayur99homes.in/',
      image: '/assets/project-realestate.webp',
      tags: ['Next.js', 'React', 'Tailwind CSS', 'Technical SEO'],
    },
    {
      id: 'freelance-crm',
      title: 'FreelanceCRM — Business Suite',
      category: 'Full-Stack SaaS Dashboard · Next.js',
      year: '2026',
      description:
        'All-in-one freelance business management web app for tracking leads, clients, projects, tasks, invoices, and analytics in one dashboard.',
      problemSolved:
        'Replaced scattered spreadsheets and disconnected tools with a single workspace covering the full freelance lifecycle from lead capture to invoicing.',
      url: 'https://freelance-crm-gules.vercel.app/',
      image: '/assets/project-psmcodes.webp',
      tags: ['Next.js', 'React', 'Tailwind CSS', 'Analytics'],
    },
    {
      id: 'toddsiq',
      title: 'ToddsIQ™ — Screen-Free Toys',
      category: 'Custom Shopify Storefront · D2C',
      year: '2026',
      description:
        'D2C e-commerce storefront for ToddsIQ™ selling screen-free, skill-building educational toys.',
      problemSolved:
        'Moved beyond rigid default Shopify templates by building a custom storefront tailored for brand storytelling, product discovery, and higher checkout conversion.',
      url: 'https://www.toddsiq.com/',
      image: '/assets/project-rtc.webp',
      tags: ['Custom Shopify', 'React', 'Vite', 'E-Commerce'],
    },
    {
      id: 'mumbaibazar',
      title: 'Mumbai Bazar — 8-Store Ethnic Brand',
      category: 'Retail & Storefront · Shopify + React',
      year: '2026',
      description:
        'Brand and store-discovery website for Mumbai Bazar highlighting sarees, designer lehengas, dulhan wear, and dress materials across 8 physical stores.',
      problemSolved:
        'Connected offline retail footfall across 8 Mumbai-region branches with a fast online catalog and store-locator experience.',
      url: 'https://mumbaibazar.com/',
      image: '/assets/project-rtc.webp',
      tags: ['Shopify', 'React', 'Vite', 'Multi-Store'],
    },
    {
      id: 'tgm-crm',
      title: 'TGM CRM — Mobile Agency App',
      category: 'Mobile Application · Flutter',
      year: '2026',
      description:
        'Mobile CRM application built for The Growth Monks to manage agency leads, clients, and internal workflows on the go.',
      problemSolved:
        'Eliminated desktop-only bottlenecks by giving the team mobile access to track leads, client status, and follow-ups in real time.',
      url: 'https://github.com/Pshravan04/tgm-crm.git',
      image: '/assets/about-studio.webp',
      tags: ['Flutter', 'Dart', 'REST API', 'Mobile CRM'],
    },
  ] as LiveProject[],

  services: [
    {
      id: 'mern-fullstack',
      index: '01',
      title: 'MERN Stack & Next.js Apps',
      subtitle: 'Scalable full-stack web applications with secure authentication, REST APIs, and MongoDB/SQL.',
      deliverables: ['React & Next.js', 'Node & Express', 'MongoDB / Supabase'],
    },
    {
      id: 'ui-ux-framer',
      index: '02',
      title: 'UI/UX, Figma & Framer',
      subtitle: 'User-focused interfaces, interactive prototypes, and animation-rich Framer or GSAP experiences.',
      deliverables: ['Figma Systems', 'Framer Sites', 'GSAP Motion'],
    },
    {
      id: 'wordpress-shopify',
      index: '03',
      title: 'WordPress & Shopify Development',
      subtitle: 'Custom WordPress/Elementor builds and Shopify storefronts with Liquid customization.',
      deliverables: ['WordPress & Elementor', 'Shopify Liquid', 'E-commerce'],
    },
    {
      id: 'seo-perf',
      index: '04',
      title: 'Technical SEO & Performance',
      subtitle: 'Search-friendly architecture, Core Web Vitals optimization, and fast loading speeds.',
      deliverables: ['Technical SEO', 'Speed Tuning', 'Clean Markup'],
    },
    {
      id: 'ai-workflows',
      index: '05',
      title: 'AI-Powered Web Solutions',
      subtitle: 'Modern AI-assisted development workflows and intelligent automation for future-ready products.',
      deliverables: ['AI Workflows', 'Rapid Delivery', 'Cloud Deployment'],
    },
  ] as ServiceItem[],

  contact: {
    headline: "Have an idea? Let's build something meaningful.",
    subtext:
      'From full-stack MERN applications to high-converting WordPress, Shopify, and Framer sites—reach out to discuss your next project.',
    email: 'shravanphutanr@gmail.com',
    phone: '+918850746549',
    phoneDisplay: '+91 88507 46549',
    handle: '@Pshravan04',
    github: 'https://github.com/Pshravan04',
    instagram: 'https://www.instagram.com/shravanweb/',
  },
};
