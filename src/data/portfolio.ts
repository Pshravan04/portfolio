export interface ResumeProject {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  highlight: string;
}

export interface LiveProject {
  id: string;
  title: string;
  category: string;
  description: string;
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
    location: 'Mumbai, India',
    timezone: 'IST · UTC+5:30',
    experience: 'Dec 2023 – Present · Full Stack',
    aboutLead:
      'I specialize in building modern, scalable, and high-performance websites and web applications from concept to deployment.',
    aboutBody:
      'My expertise spans full-stack MERN development, Next.js, WordPress, Shopify, and Framer—paired with strong UI/UX design, database management, technical SEO, and AI-powered development workflows to deliver efficient, future-ready digital products.',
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

  resumeProjects: [
    {
      id: 'agency-crm',
      index: '01',
      title: 'Agency CRM',
      category: 'Full-Stack MERN Application',
      highlight: 'Auth · Client & Lead Tracking · Analytics',
      description:
        'Developed a full-stack CRM for agencies with secure authentication, client management, project tracking, lead management, and dashboard analytics. Built scalable REST APIs, integrated MongoDB for data management, and implemented a responsive, performance-optimized interface.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST API'],
    },
    {
      id: 'udanix',
      index: '02',
      title: 'Udanix – Consultants Portal',
      category: 'Role-Based Management Platform',
      highlight: 'RBAC · Dynamic Dashboards · Optimized Queries',
      description:
        'Built a consultant management platform featuring user authentication, profile management, dynamic dashboards, and role-based access. Developed reusable React components, backend APIs, and optimized database queries for efficient performance.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    },
    {
      id: 'mayur99',
      index: '03',
      title: 'Mayur99 Homes – Real Estate Portal',
      category: 'Full-Stack Property Platform',
      highlight: 'Advanced Filtering · SEO Architecture',
      description:
        'Engineered a responsive property listing platform with advanced property filtering, inquiry forms, and dynamic property pages. Focused on SEO-friendly architecture, optimized loading speed, and scalable backend integration.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    },
    {
      id: 'truva',
      index: '04',
      title: 'Truva Real Estate',
      category: 'Multi-Category Property Platform',
      highlight: 'Search Filters · Reusable Architecture',
      description:
        'Developed a modern real estate platform supporting multiple property categories, search filters, and responsive layouts. Implemented REST APIs, database integration, and reusable frontend architecture for maintainability.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    },
    {
      id: 'aspira',
      index: '05',
      title: 'ASPIRA – Luxury Facade Website',
      category: 'Animation-Driven Corporate Site',
      highlight: 'Immersive UI · Smooth GSAP Motion',
      description:
        'Designed and developed a premium, animation-driven corporate website with immersive UI, smooth GSAP interactions, and responsive layouts. Optimized rendering performance while creating a visually engaging user experience.',
      stack: ['React.js', 'Tailwind CSS', 'GSAP', 'JavaScript'],
    },
  ] as ResumeProject[],

  liveProjects: [
    {
      id: 'psmcodes',
      title: 'PSMcodes — Web Agency',
      category: 'Website · Develop & Design with SEO',
      description:
        'Conversion-oriented web agency presence built for technical clarity and search visibility.',
      url: 'https://psmcodes.com/',
      image: '/assets/project-psmcodes.webp',
      tags: ['Web Design', 'Front-End', 'Technical SEO'],
    },
    {
      id: 'realestate-htd',
      title: 'Harsh Tirupati Infra — Real Estate',
      category: 'Website · Develop & Design',
      description:
        'Structured property showcase with architectural clarity and direct inquiry flows.',
      url: 'https://btcdemo.in/htd/',
      image: '/assets/project-realestate.webp',
      tags: ['UI/UX Design', 'Responsive Web', 'Lead Flows'],
    },
    {
      id: 'rtc',
      title: 'RTC — Sweets Shop Website',
      category: 'Website · Develop & Design',
      description:
        'Heritage confectionery storefront balancing rich product presentation with clean navigation.',
      url: 'https://designblast.org/RTC/',
      image: '/assets/project-rtc.webp',
      tags: ['Web Design', 'Brand Presentation', 'Front-End'],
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
