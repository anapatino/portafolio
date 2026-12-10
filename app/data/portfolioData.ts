import type { Language } from "@/app/context/LanguageContext";

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  role: string;
  description: string;
  highlights: string[];
  dotColor: string;
}

export interface ServiceItem {
  title: string;
  image: string;
  color: string;
  description: string;
}

export interface ProjectGalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectExtraSection {
  title: string;
  content: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  shortName: string;
  role: string;
  organization: string;
  period: string;
  image: string;
  gallery?: ProjectGalleryPhoto[];
  description: string;
  challenge?: string;
  solution?: string;
  highlights: string[];
  extraSections?: ProjectExtraSection[];
  techStack: string[];
  categories: string[];
  liveUrl?: string;
  repoUrl?: string;
  link: string;
}

export const experiences: ExperienceItem[] = [
  {
    company: "NailsStudio",
    location: "Remote · SaaS Platform",
    period: "Nov. 2026 – Dec. 2026",
    role: "Full Stack / Frontend Developer",
    description:
      "Developed a multi-tenant SaaS platform with React.js, Next.js, TypeScript, and Tailwind CSS, deployed on Vercel, enabling nail salons to manage 24/7 online bookings, service catalogs, and finances.",
    highlights: [
      "Built a multi-tenant architecture generating personalized salon web pages for 24/7 online bookings and service catalogs.",
      "Implemented an appointment scheduling module with automated WhatsApp confirmations and reminders, reducing no-shows.",
      "Created a real-time financial dashboard for income, expenses, inventory, and net balance control with scalable subscription plans.",
    ],
    dotColor: "#C5B49D",
  },
  {
    company: "Moto Toro",
    location: "Colombia",
    period: "Oct. 2026 – Dec. 2026",
    role: "Platform & Inventory Administrator",
    description:
      "Administration and daily operation of Moto Toro's digital inventory management platform for motorcycle spare parts, stock control, supplier entries, and order dispatch.",
    highlights: [
      "Administered the inventory management platform to track motorcycle spare parts, SKU categorization, and real-time stock levels.",
      "Managed product catalog updates, pricing, incoming supplier shipments, and low-stock alerts to keep operations running smoothly.",
      "Coordinated digital order tracking and inventory reconciliation between physical warehouse stock and the management platform.",
    ],
    dotColor: "#1A1A1A",
  },
  {
    company: "SIGEPRO · Universidad Popular del Cesar",
    location: "Valledupar, Colombia",
    period: "Jul. 2026 – Present",
    role: "Frontend Developer (Angular)",
    description:
      "Information System for Degree Process Management. Designed a modular Angular frontend architecture supporting 8+ academic modalities with Azure AD SSO, real-time dashboards, and E2E testing.",
    highlights: [
      "Designed modular frontend architecture with Standalone Components, Signals, and Control Flow, supporting +8 academic modalities with lazy loading.",
      "Integrated SSO with Azure AD (MSAL) and RBAC, with an HTTP interceptor for transparent JWT refresh via ReplaySubject.",
      "Built a reusable component catalog (dynamic tables, modals, viewers), accelerating development by 40%, plus Apache ECharts dashboards and Playwright E2E suites.",
    ],
    dotColor: "#C5B49D",
  },
  {
    company: "Grownet UK",
    location: "London, United Kingdom",
    period: "Apr. 2024 – Oct. 2026",
    role: "Frontend Developer (React / Next.js)",
    description:
      "Frontend developer specializing in React.js and Next.js for e-commerce and B2B foodservice, focused on technical SEO, Core Web Vitals optimization, and automated testing.",
    highlights: [
      "Led the technical and organic SEO strategy, increasing web traffic and attracting qualified leads in the UK market.",
      "Optimized Core Web Vitals with Next.js and React.js, improving page load times by 30% via SSR.",
      "Developed unit test suites with Jest, raising code coverage and reducing production errors.",
    ],
    dotColor: "#1A1A1A",
  },
  {
    company: "Maíz Restaurant",
    location: "United States",
    period: "Jul. 2024 – Aug. 2024",
    role: "Frontend Developer (React)",
    description:
      "Developed a comprehensive web platform for online order management and an interactive menu using React.js and Next.js, deployed on Vercel.",
    highlights: [
      "Integrated Firebase Authentication for secure customer registration and Cloud Firestore for real-time order synchronization.",
      "Designed a fully responsive web interface with Tailwind CSS, increasing online order conversions and customer satisfaction.",
    ],
    dotColor: "#C5B49D",
  },
  {
    company: "Freelancer",
    location: "Colombia",
    period: "Jan. 2020 – Apr. 2024",
    role: "Full Stack / Frontend Developer",
    description:
      "Designed and built custom web platforms, e-commerce solutions, and mobile applications tailored to each client's business needs.",
    highlights: [
      "Built custom web platforms, e-commerce stores, and mobile apps with React.js, Next.js, and Firebase.",
      "Integrated CRM workflows and real-time databases with Cloud Firestore, improving client management.",
      "Configured Docker environments and deployments on AWS and Vercel for projects with .NET Core backends.",
    ],
    dotColor: "#1A1A1A",
  },
];

export const services: ServiceItem[] = [
  {
    title: "UI/ UX Design",
    image: "/home/ui-preview.png",
    color: "bg-[#1A1A1A]",
    description:
      "Creating intuitive and engaging user experiences through user research, wireframing, and reusable component systems that accelerate development by up to 40%.",
  },
  {
    title: "Web Apps",
    image: "/home/web-design-preview.png",
    color: "bg-[#EAE3D9]",
    description:
      "Scalable web applications built with React.js, Next.js, Angular, and TypeScript, featuring modular architectures, Azure AD SSO, and real-time dashboards.",
  },
  {
    title: "E-commerce Solutions",
    image: "/home/maiz-restaurant-preview.png",
    color: "bg-[#EAE3D9]",
    description:
      "End-to-end e-commerce and multi-tenant SaaS platforms with real-time order synchronization, CRM integrations, inventory control, and conversion-focused UX.",
  },
  {
    title: "Technical SEO & Performance",
    image: "/home/landing-preview.png",
    color: "bg-[#1A1A1A]",
    description:
      "Technical and organic SEO strategies paired with Core Web Vitals optimization and SSR in Next.js, reducing load times by 30% and boosting qualified leads.",
  },
  {
    title: "Landing Page",
    image: "/home/landing-preview.png",
    color: "bg-[#EAE3D9]",
    description:
      "High-converting, responsive landing pages designed with Tailwind CSS to capture attention, strengthen brand presence, and maximize user conversions.",
  },
  {
    title: "Mobile Apps",
    image: "/home/mobile-design-preview.png",
    color: "bg-[#1A1A1A]",
    description:
      "Cross-platform mobile application development with React Native and Flutter, integrated with Firebase for real-time data and seamless user experiences.",
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    slug: "sigepro",
    title: "SIGEPRO - Information System for Degree Process Management",
    shortName: "SIGEPRO",
    role: "Frontend Developer (Angular)",
    organization: "Universidad Popular del Cesar",
    period: "Jul. 2026 – Present",
    image: "/home/login-sigepro.png",
    gallery: [
      {
        src: "/home/register-sigepro.png",
        alt: "SIGEPRO web interface preview",
        caption: "Modular Angular interface for degree process management",
      },
       
      
        {
        src: "/home/website-2-sigepro.png",
        alt: "SIGEPRO web interface preview",
        caption: "Modular Angular interface for degree process management",
      },
        {
        src: "/home/website-3-sigepro.png",
        alt: "SIGEPRO web interface preview",
        caption: "Modular Angular interface for degree process management",
      },
        {
        src: "/home/website-4-sigepro.png",
        alt: "SIGEPRO web interface preview",
        caption: "Modular Angular interface for degree process management",
      },
        {
        src: "/home/website-5-sigepro.png",
        alt: "SIGEPRO web interface preview",
        caption: "Modular Angular interface for degree process management",
      },
        {
        src: "/home/website-6-sigepro.png",
        alt: "SIGEPRO web interface preview 6",
        caption: "Modular Angular interface for degree process management 6",
      },
        {
        src: "/home/website-7-sigepro.png",
        alt: "SIGEPRO web interface preview 7",
        caption: "Modular Angular interface for degree process management 7",
      },
         {
        src: "/home/login-sigepro.png",
        alt: "SIGEPRO web interface preview",
        caption: "Modular Angular interface for degree process management",
      },
    ],
    description:
      "Comprehensive information system for automating and managing degree processes in the Systems Engineering program at Universidad Popular del Cesar, supporting 8+ academic modalities with a modular Angular architecture and .NET Core / PostgreSQL backend on AWS.",
    challenge:
      "Degree procedures were fragmented across manual workflows and multiple academic modalities, making multi-stage tracking, role-based access, and real-time reporting difficult for students and faculty.",
    solution:
      "Architected a modular Angular frontend using Standalone Components, Signals, and lazy loading, paired with Azure AD SSO (MSAL), a reusable UI component catalog, Apache ECharts dashboards, and Playwright E2E testing.",
    highlights: [
      "Designed modular frontend architecture with Standalone Components, Signals, and Control Flow, supporting +8 academic modalities with lazy loading.",
      "Integrated SSO with Azure AD (MSAL) and RBAC, with an HTTP interceptor for transparent JWT refresh via ReplaySubject.",
      "Built a reusable component catalog (dynamic tables, modals, viewers), reducing code redundancy and accelerating development by 40%.",
      "Developed interfaces for multi-stage request tracking and integrated real-time dashboards with Apache ECharts.",
      "Implemented end-to-end test suites with Playwright on critical flows, guaranteeing zero regressions in production.",
    ],
    techStack: [
      "Angular",
      "TypeScript",
      "Signals",
      "Azure AD (MSAL)",
      "Apache ECharts",
      "Playwright",
      ".NET Core",
      "PostgreSQL",
      "AWS",
    ],
    categories: [
      "Angular",
      "Information System",
      "Azure AD SSO",
      "Apache ECharts",
    ],
    link: "/projects/sigepro",
  },
  {
    id: 2,
    slug: "nailsstudio",
    title: "NailsStudio - Management & Booking SaaS for Nail Salons",
    shortName: "NailsStudio",
    role: "Full Stack / Frontend Developer",
    organization: "NailsStudio SaaS",
    period: "Nov. 2026 – Dec. 2026",
    image: "/home/nailsstudio-preview.jpg",
    gallery: [
      {
        src: "/home/nailsstudio-preview.jpg",
        alt: "NailsStudio SaaS dashboard and booking calendar",
        caption: "Multi-tenant salon dashboard, revenue metrics, and booking calendar",
      },
    ],
    description:
      "Multi-tenant SaaS platform built with React.js, Next.js, TypeScript, and Tailwind CSS, deployed on Vercel, generating custom salon web pages for 24/7 online bookings, service catalogs, WhatsApp automation, and real-time financial control.",
    challenge:
      "Independent nail salons relied on manual chat scheduling, leading to missed appointments, disorganized service catalogs, and no clear visibility into daily net balance or inventory.",
    solution:
      "Built a multi-tenant Next.js SaaS that provisions personalized salon storefronts, automates WhatsApp appointment reminders, and provides a real-time financial and inventory dashboard.",
    highlights: [
      "Developed a multi-tenant SaaS with React.js, Next.js, TypeScript, and Tailwind CSS, deployed on Vercel, generating personalized web pages for 24/7 online bookings and service catalogs.",
      "Implemented an appointment scheduling module with automated WhatsApp confirmations and reminders, reducing no-shows and streamlining daily schedule management.",
      "Built a real-time financial dashboard for income, expenses, inventory, and net balance control, alongside a scalable subscription plan architecture and responsive UI.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "WhatsApp Automation",
      "Vercel",
    ],
    categories: [
      "Multi-tenant SaaS",
      "Next.js",
      "Financial Dashboard",
      "Booking System",
    ],
    link: "/projects/nailsstudio",
  },
  {
    id: 3,
    slug: "maiz-restaurant",
    title: "Maíz Restaurant - Interactive Menu & Order Platform",
    shortName: "Maíz Restaurant",
    role: "Frontend Developer (React)",
    organization: "Maíz Restaurant · United States",
    period: "Jul. 2024 – Aug. 2024",
    image: "/home/maiz-restaurant-preview.png",
    gallery: [
      {
        src: "/home/maiz-restaurant-preview.png",
        alt: "Maíz Restaurant web platform preview",
        caption: "Interactive digital menu and online order experience",
      },
    ],
    description:
      "Comprehensive web platform for order management and interactive menu for Maíz Restaurant in the United States, built with React.js and Next.js, deployed on Vercel with Firebase Authentication and real-time Cloud Firestore synchronization.",
    challenge:
      "The restaurant needed a fast, mobile-friendly online ordering experience with real-time order updates and secure customer accounts.",
    solution:
      "Developed a responsive React and Next.js web application integrated with Firebase Auth and Cloud Firestore for instant order synchronization.",
    highlights: [
      "Developed an integral web platform for order management and interactive menu using React.js and Next.js, deployed on Vercel.",
      "Integrated Firebase Authentication for secure customer registration and Cloud Firestore for real-time order synchronization, smoothly processing daily transactions.",
      "Designed a fully responsive web UI with Tailwind CSS, increasing online order conversions and improving customer satisfaction.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Firebase Auth",
      "Cloud Firestore",
      "Vercel",
    ],
    categories: [
      "Frontend Development",
      "User Authentication",
      "Real-time Orders",
      "Tailwind CSS",
    ],
    link: "/projects/maiz-restaurant",
  },
  {
    id: 4,
    slug: "moto-toro",
    title: "Moto Toro - Inventory & Operations Management Platform",
    shortName: "Moto Toro",
    role: "Platform & Inventory Administrator",
    organization: "Moto Toro · Colombia",
    period: "Oct. 2026 – Dec. 2026",
    image: "/home/mototoro-dashboard.jpg",
    gallery: [
      {
        src: "/home/mototoro-dashboard.jpg",
        alt: "Moto Toro inventory management dashboard",
        caption: "Digital inventory control, SKU tracking, and order metrics",
      },
      {
        src: "/home/mototoro-inventory.jpg",
        alt: "Moto Toro spare parts warehouse operations",
        caption: "Physical spare parts warehouse and stock verification",
      },
    ],
    description:
      "Platform administration for Moto Toro's motorcycle and spare parts inventory, overseeing stock control, SKU catalogs, supplier entries, and order dispatch workflows.",
    challenge:
      "High-turnover motorcycle spare parts required accurate synchronization between physical warehouse shelves, supplier deliveries, and the digital sales catalog.",
    solution:
      "Administered the inventory management platform to standardize SKU categorization, automate low-stock monitoring, and reconcile daily warehouse movements.",
    highlights: [
      "Administered the inventory management platform to track motorcycle spare parts, stock levels, SKU categorization, and warehouse movements.",
      "Managed product catalog updates, pricing, incoming supplier shipments, and low-stock alerts to ensure operational continuity.",
      "Streamlined daily order dispatch and inventory reconciliation workflows between physical warehouse stock and the digital platform.",
    ],
    techStack: [
      "Inventory Platform",
      "Stock Control",
      "Catalog Management",
      "Operations",
    ],
    categories: [
      "Platform Admin",
      "Inventory Management",
      "Operations",
      "Stock Control",
    ],
    link: "/projects/moto-toro",
  },
  {
    id: 5,
    slug: "cotiznow",
    title: "Cotiznow - Materials and Quotations Management for Hardware Stores",
    shortName: "Cotiznow",
    role: "Mobile Developer & UI/UX Designer",
    organization: "Cotiznow",
    period: "2023",
    image: "/home/mobile-design-preview.png",
    gallery: [
      {
        src: "/home/mobile-design-preview.png",
        alt: "Cotiznow mobile application preview",
        caption: "Mobile interface for hardware materials and instant quotations",
      },
    ],
    description:
      "Mobile application for materials and quotations management in a hardware store, developed with Flutter and Firebase to streamline client quotes and material lists.",
    challenge:
      "Hardware store staff spent excessive time preparing manual material quotes and checking updated item prices for customers.",
    solution:
      "Created a cross-platform Flutter mobile app backed by Firebase to browse materials, calculate totals, and generate client quotations on the spot.",
    highlights: [
      "Designed and developed a cross-platform mobile application for hardware store material catalogs and customer quotations.",
      "Integrated Firebase for real-time quotation storage, material pricing updates, and fast quote generation.",
      "Created an intuitive mobile-first UX focused on rapid item lookup and quotation sharing.",
    ],
    techStack: ["Flutter", "Firebase", "UI/UX Design", "Mobile App"],
    categories: ["Product Design", "Mobile App", "UX Research"],
    link: "/projects/cotiznow",
  },
];

export const education = {
  degree: "Systems Engineering",
  institution: "Universidad Popular del Cesar",
  period: "2020 – Present",
  expectedGraduation: "Expected graduation: June 2027",
  highlights: [
    "Specialization in Software Development.",
    "Guest speaker at the university on software development topics.",
  ],
};

export const certifications = [
  {
    title: "MySQL Database Construction",
    issuer: "SENA",
  },
  {
    title: "CISCO CCNA: Introduction to Networks and Networking Fundamentals",
    issuer: "CISCO",
  },
  {
    title: "Python Fundamentals and Cybersecurity",
    issuer: "CISCO",
  },
  {
    title: "Unity Essentials Pathway",
    issuer: "Unity",
  },
  {
    title:
      "Frontend & Mobile Specialization: React.js, Next.js, React Native, TypeScript, MongoDB",
    issuer: "Specialization",
  },
];

export const skillGroups = [
  {
    category: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "React Hooks",
      "React Router",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Mobile Development",
    skills: ["React Native", "Flutter"],
  },
  {
    category: "Testing & Quality",
    skills: ["Jest", "Unit Testing", "Playwright", "Web Accessibility (a11y)"],
  },
  {
    category: "Backend & Databases",
    skills: [
      "Firebase (Auth, Firestore)",
      ".NET Core",
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "SQL",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    category: "Tools & DevOps",
    skills: ["Git", "GitHub", "Vercel", "Docker", "AWS", "Jira"],
  },
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "Intermediate" },
];

export const experiencesEs: ExperienceItem[] = [
  {
    company: "NailsStudio",
    location: "Remoto · Plataforma SaaS",
    period: "Nov. 2026 – Dic. 2026",
    role: "Desarrolladora Full Stack / Frontend",
    description:
      "Desarrollé una plataforma SaaS multi-tenant con React.js, Next.js, TypeScript y Tailwind CSS, desplegada en Vercel, permitiendo a salones de uñas gestionar reservas online 24/7, catálogos de servicios y finanzas.",
    highlights: [
      "Construí una arquitectura multi-tenant que genera páginas web personalizadas por salón para reservas online 24/7 y catálogos de servicios.",
      "Implementé un módulo de agendamiento de citas con confirmaciones y recordatorios automatizados por WhatsApp, reduciendo las inasistencias.",
      "Creé un panel financiero en tiempo real para el control de ingresos, egresos, inventario y balance neto con planes de suscripción escalables.",
    ],
    dotColor: "#C5B49D",
  },
  {
    company: "Moto Toro",
    location: "Colombia",
    period: "Oct. 2026 – Dic. 2026",
    role: "Administradora de Plataforma e Inventario",
    description:
      "Administración y operación diaria de la plataforma digital de gestión de inventario de Moto Toro para repuestos de motocicletas, control de stock, entradas de proveedores y despacho de pedidos.",
    highlights: [
      "Administré la plataforma de gestión de inventario para controlar repuestos de motocicletas, categorización por SKU y niveles de stock en tiempo real.",
      "Gestioné actualizaciones del catálogo de productos, precios, ingresos de mercancía de proveedores y alertas de stock bajo para mantener la continuidad operativa.",
      "Coordiné el seguimiento digital de pedidos y la conciliación de inventario entre el almacén físico y la plataforma de gestión.",
    ],
    dotColor: "#1A1A1A",
  },
  {
    company: "SIGEPRO · Universidad Popular del Cesar",
    location: "Valledupar, Colombia",
    period: "Jul. 2026 – Presente",
    role: "Desarrolladora Frontend (Angular)",
    description:
      "Sistema de Información para la Gestión de Procesos de Grado. Diseñé una arquitectura frontend modular en Angular con soporte para más de 8 modalidades académicas, SSO con Azure AD, tableros en tiempo real y pruebas E2E.",
    highlights: [
      "Diseñé una arquitectura frontend modular con Standalone Components, Signals y Control Flow, soportando +8 modalidades académicas con lazy loading.",
      "Integré SSO con Azure AD (MSAL) y RBAC, con un interceptor HTTP para la renovación transparente de JWT mediante ReplaySubject.",
      "Construí un catálogo de componentes reutilizables (tablas dinámicas, modales, visores), acelerando el desarrollo en un 40%, además de tableros en Apache ECharts y suites E2E con Playwright.",
    ],
    dotColor: "#C5B49D",
  },
  {
    company: "Grownet UK",
    location: "Londres, Reino Unido",
    period: "Abr. 2024 – Oct. 2026",
    role: "Desarrolladora Frontend (React / Next.js)",
    description:
      "Desarrolladora frontend especializada en React.js y Next.js para e-commerce y foodservice B2B, enfocada en SEO técnico, optimización de Core Web Vitals y pruebas automatizadas.",
    highlights: [
      "Lideré la estrategia de SEO técnico y orgánico, incrementando el tráfico web y atrayendo leads calificados en el mercado del Reino Unido.",
      "Optimicé los Core Web Vitals con Next.js y React.js, mejorando los tiempos de carga en un 30% mediante SSR.",
      "Desarrollé suites de pruebas unitarias con Jest, aumentando la cobertura de código y reduciendo errores en producción.",
    ],
    dotColor: "#1A1A1A",
  },
  {
    company: "Maíz Restaurant",
    location: "Estados Unidos",
    period: "Jul. 2024 – Ago. 2024",
    role: "Desarrolladora Frontend (React)",
    description:
      "Desarrollé una plataforma web integral para la gestión de pedidos en línea y menú interactivo utilizando React.js y Next.js, desplegada en Vercel.",
    highlights: [
      "Integré Firebase Authentication para el registro seguro de clientes y Cloud Firestore para la sincronización de pedidos en tiempo real.",
      "Diseñé una interfaz web totalmente responsiva con Tailwind CSS, aumentando la conversión de pedidos en línea y la satisfacción del cliente.",
    ],
    dotColor: "#C5B49D",
  },
  {
    company: "Freelancer",
    location: "Colombia",
    period: "Ene. 2020 – Abr. 2024",
    role: "Desarrolladora Full Stack / Frontend",
    description:
      "Diseñé y desarrollé plataformas web a medida, soluciones de comercio electrónico y aplicaciones móviles adaptadas a las necesidades de cada cliente.",
    highlights: [
      "Construí plataformas web personalizadas, tiendas e-commerce y aplicaciones móviles con React.js, Next.js y Firebase.",
      "Integré flujos de CRM y bases de datos en tiempo real con Cloud Firestore, optimizando la gestión de clientes.",
      "Configuré entornos Docker y despliegues en AWS y Vercel para proyectos con backends en .NET Core.",
    ],
    dotColor: "#1A1A1A",
  },
];

export const servicesEs: ServiceItem[] = [
  {
    title: "Diseño UI / UX",
    image: "/home/ui-preview.png",
    color: "bg-[#1A1A1A]",
    description:
      "Creación de experiencias de usuario intuitivas y atractivas mediante investigación, wireframes y sistemas de componentes reutilizables que aceleran el desarrollo hasta en un 40%.",
  },
  {
    title: "Aplicaciones Web",
    image: "/home/register-sigepro.png",
    color: "bg-[#EAE3D9]",
    description:
      "Aplicaciones web escalables construidas con React.js, Next.js, Angular y TypeScript, con arquitecturas modulares, SSO con Azure AD y tableros en tiempo real.",
  },
  {
    title: "Soluciones E-commerce",
    image: "/home/nails-studio-plataform.jpeg",
    color: "bg-[#EAE3D9]",
    description:
      "Plataformas e-commerce y SaaS multi-tenant integrales con sincronización de pedidos en tiempo real, integraciones CRM, control de inventario y UX enfocada en conversión.",
  },
  {
    title: "SEO Técnico y Rendimiento",
    image: "/home/seo-tecnico.png",
    color: "bg-[#1A1A1A]",
    description:
      "Estrategias de SEO técnico y orgánico junto con optimización de Core Web Vitals y SSR en Next.js, reduciendo los tiempos de carga en un 30% y aumentando leads calificados.",
  },
  {
    title: "Landing Pages",
    image: "/home/landing-preview.png",
    color: "bg-[#EAE3D9]",
    description:
      "Landing pages responsivas y de alta conversión diseñadas con Tailwind CSS para captar atención, fortalecer la presencia de marca y maximizar conversiones.",
  },
  {
    title: "Aplicaciones Móviles",
    image: "/home/mobile-design-preview.png",
    color: "bg-[#1A1A1A]",
    description:
      "Desarrollo de aplicaciones móviles multiplataforma con React Native y Flutter, integradas con Firebase para datos en tiempo real y experiencias fluidas.",
  },
];

export const projectsEs: ProjectItem[] = [
  {
    id: 1,
    slug: "sigepro",
    title: "SIGEPRO - Sistema de Información para Gestión de Procesos de Grado",
    shortName: "SIGEPRO",
    role: "Desarrolladora Frontend (Angular)",
    organization: "Universidad Popular del Cesar",
    period: "Jul. 2026 – Presente",
    image: "/home/login-sigepro.png",
    gallery: [
      {
        src: "/home/register-sigepro.png",
        alt: "Vista previa de la interfaz web de SIGEPRO",
        caption: "Interfaz modular en Angular para gestión de procesos de grado",
      },
      {
        src: "/home/login-sigepro.png",
        alt: "Vista previa del inicio de sesión de SIGEPRO",
        caption: "Acceso institucional con Azure AD SSO y arquitectura modular",
      },
    ],
    description:
      "Sistema integral de información para automatizar y gestionar los procesos de grado del programa de Ingeniería de Sistemas en la Universidad Popular del Cesar, soportando más de 8 modalidades académicas con arquitectura modular en Angular y backend en .NET Core / PostgreSQL sobre AWS.",
    challenge:
      "Los trámites de grado estaban fragmentados en flujos manuales y múltiples modalidades académicas, dificultando el seguimiento por etapas, el control de acceso por roles y los reportes en tiempo real para estudiantes y docentes.",
    solution:
      "Arquitecté un frontend modular en Angular usando Standalone Components, Signals y lazy loading, junto con Azure AD SSO (MSAL), un catálogo de componentes UI reutilizables, tableros en Apache ECharts y pruebas E2E con Playwright.",
    highlights: [
      "Diseñé la arquitectura frontend modular con Standalone Components, Signals y Control Flow, soportando +8 modalidades académicas con lazy loading.",
      "Integré SSO con Azure AD (MSAL) y RBAC, con interceptor HTTP para renovación transparente de JWT mediante ReplaySubject.",
      "Construí un catálogo de componentes reutilizables (tablas dinámicas, modales, visores), reduciendo redundancia y acelerando el desarrollo en un 40%.",
      "Desarrollé interfaces para seguimiento multietapa de solicitudes e integré tableros en tiempo real con Apache ECharts.",
      "Implementé suites de pruebas end-to-end con Playwright en flujos críticos, garantizando cero regresiones en producción.",
    ],
    techStack: [
      "Angular",
      "TypeScript",
      "Signals",
      "Azure AD (MSAL)",
      "Apache ECharts",
      "Playwright",
      ".NET Core",
      "PostgreSQL",
      "AWS",
    ],
    categories: [
      "Angular",
      "Sistema de Información",
      "Azure AD SSO",
      "Apache ECharts",
    ],
    link: "/projects/sigepro",
  },
  {
    id: 2,
    slug: "nailsstudio",
    title: "NailsStudio - SaaS de Gestión y Reservas para Salones de Uñas",
    shortName: "NailsStudio",
    role: "Desarrolladora Full Stack / Frontend",
    organization: "NailsStudio SaaS",
    period: "Nov. 2026 – Dic. 2026",
    image: "/home/nails-studio-plataform.jpeg",
    gallery: [
      {
        src: "/home/nails-studio-admin.png",
        alt: "Panel y calendario de reservas de NailsStudio SaaS",
        caption: "Panel multi-tenant para salones, métricas de ingresos y calendario de citas",
      },
        {
        src: "/home/nails-studio-admin-2.png",
        alt: "Panel y calendario de reservas de NailsStudio SaaS",
        caption: "Panel multi-tenant para salones, métricas de ingresos y calendario de citas",
      },
      {
        src: "/home/nails-studio-admin-3.png",
        alt: "Panel y calendario de reservas de NailsStudio SaaS",
        caption: "Panel multi-tenant para salones, métricas de ingresos y calendario de citas",
      },
    ],
    description:
      "Plataforma SaaS multi-tenant construida con React.js, Next.js, TypeScript y Tailwind CSS, desplegada en Vercel, que genera páginas web personalizadas por salón para reservas online 24/7, catálogos de servicios, automatización por WhatsApp y control financiero en tiempo real.",
    challenge:
      "Los salones de uñas independientes dependían de agendamientos manuales por chat, lo que generaba citas perdidas, catálogos desordenados y poca visibilidad sobre el balance neto diario o el inventario.",
    solution:
      "Construí un SaaS multi-tenant en Next.js que genera vitrinas personalizadas por salón, automatiza recordatorios de citas por WhatsApp y ofrece un panel financiero y de inventario en tiempo real.",
    highlights: [
      "Desarrollé un SaaS multi-tenant con React.js, Next.js, TypeScript y Tailwind CSS, desplegado en Vercel, generando sitios personalizados para reservas 24/7 y catálogos de servicios.",
      "Implementé un módulo de agendamiento con confirmaciones y recordatorios automatizados por WhatsApp, reduciendo ausencias y optimizando la agenda diaria.",
      "Construí un panel financiero en tiempo real para ingresos, gastos, inventario y balance neto, junto con una arquitectura escalable de planes de suscripción y UI responsiva.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Automatización WhatsApp",
      "Vercel",
    ],
    categories: [
      "SaaS Multi-tenant",
      "Next.js",
      "Panel Financiero",
      "Sistema de Reservas",
    ],
    link: "/projects/nailsstudio",
  },
  {
    id: 3,
    slug: "maiz-restaurant",
    title: "Maíz Restaurant - Menú Interactivo y Plataforma de Pedidos",
    shortName: "Maíz Restaurant",
    role: "Desarrolladora Frontend (React)",
    organization: "Maíz Restaurant · Estados Unidos",
    period: "Jul. 2024 – Ago. 2024",
    image: "/home/maiz-restaurant-preview.png",
    gallery: [
      {
        src: "/home/maiz-restaurant-preview.png",
        alt: "Vista previa de la plataforma web de Maíz Restaurant",
        caption: "Menú digital interactivo y experiencia de pedidos en línea",
      },
    ],
    description:
      "Plataforma web integral para gestión de pedidos y menú interactivo para Maíz Restaurant en Estados Unidos, desarrollada con React.js y Next.js, desplegada en Vercel con Firebase Authentication y sincronización en tiempo real mediante Cloud Firestore.",
    challenge:
      "El restaurante necesitaba una experiencia de pedidos en línea rápida y adaptable a móviles, con actualizaciones en tiempo real y cuentas seguras para clientes.",
    solution:
      "Desarrollé una aplicación web responsiva con React y Next.js integrada con Firebase Auth y Cloud Firestore para sincronización instantánea de órdenes.",
    highlights: [
      "Desarrollé una plataforma web integral para gestión de pedidos y menú interactivo usando React.js y Next.js, desplegada en Vercel.",
      "Integré Firebase Authentication para el registro seguro de clientes y Cloud Firestore para la sincronización en tiempo real de pedidos diarios.",
      "Diseñé una interfaz web completamente responsiva con Tailwind CSS, incrementando la conversión de pedidos y la satisfacción del cliente.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Firebase Auth",
      "Cloud Firestore",
      "Vercel",
    ],
    categories: [
      "Desarrollo Frontend",
      "Autenticación",
      "Pedidos en Tiempo Real",
      "Tailwind CSS",
    ],
    link: "/projects/maiz-restaurant",
  },
  {
    id: 4,
    slug: "moto-toro",
    title: "Moto Toro - Plataforma de Gestión de Inventario y Operaciones",
    shortName: "Moto Toro",
    role: "Administradora de Plataforma e Inventario",
    organization: "Moto Toro · Colombia",
    period: "Oct. 2026 – Dic. 2026",
    image: "/home/moto-toro-inventario.jpeg",
    gallery: [
      {
        src: "/home/moto-toro.jpeg",
        alt: "Panel de gestión de inventario de Moto Toro",
        caption: "Control digital de inventario, seguimiento de SKU y métricas de pedidos",
      },
      {
        src: "/home/moto-toro-inventario.jpeg",
        alt: "Operaciones en bodega de repuestos Moto Toro",
        caption: "Bodega física de repuestos y verificación de existencias",
      },
    ],
    description:
      "Administración de plataforma para el inventario de motocicletas y repuestos de Moto Toro, supervisando el control de stock, catálogos de SKU, ingresos de proveedores y flujos de despacho de pedidos.",
    challenge:
      "Los repuestos de alta rotación requerían sincronización precisa entre las estanterías físicas de bodega, las entregas de proveedores y el catálogo digital de ventas.",
    solution:
      "Administré la plataforma de gestión de inventario para estandarizar la categorización de SKU, automatizar alertas de stock bajo y conciliar los movimientos diarios de bodega.",
    highlights: [
      "Administré la plataforma de gestión de inventario para monitorear repuestos de motocicletas, niveles de stock, categorización de SKU y movimientos de bodega.",
      "Gestioné actualizaciones del catálogo de productos, precios, despachos entrantes de proveedores y alertas de stock bajo para asegurar la continuidad operativa.",
      "Agilicé los flujos diarios de despacho y conciliación de inventario entre la bodega física y la plataforma digital.",
    ],
    techStack: [
      "Plataforma de Inventario",
      "Control de Stock",
      "Gestión de Catálogo",
      "Operaciones",
    ],
    categories: [
      "Admin. de Plataforma",
      "Gestión de Inventario",
      "Operaciones",
      "Control de Stock",
    ],
    link: "/projects/moto-toro",
  },
  {
    id: 5,
    slug: "cotiznow",
    title: "Cotiznow - Gestión de Materiales y Cotizaciones para Ferreterías",
    shortName: "Cotiznow",
    role: "Desarrolladora Móvil y Diseñadora UI/UX",
    organization: "Cotiznow",
    period: "2023",
    image: "/home/mobile-design-preview.png",
    gallery: [
      {
        src: "/home/mobile-design-preview.png",
        alt: "Vista previa de la aplicación móvil Cotiznow",
        caption: "Interfaz móvil para materiales de ferretería y cotizaciones instantáneas",
      },
    ],
    description:
      "Aplicación móvil para la gestión de materiales y cotizaciones en ferreterías, desarrollada con Flutter y Firebase para agilizar presupuestos a clientes y listas de materiales.",
    challenge:
      "El personal de ferretería dedicaba demasiado tiempo a elaborar cotizaciones manuales y consultar precios actualizados de materiales para los clientes.",
    solution:
      "Creé una app móvil multiplataforma en Flutter respaldada por Firebase para explorar materiales, calcular totales y generar cotizaciones al instante.",
    highlights: [
      "Diseñé y desarrollé una aplicación móvil multiplataforma para catálogos de materiales de ferretería y cotizaciones de clientes.",
      "Integré Firebase para el almacenamiento en tiempo real de cotizaciones, actualización de precios y generación rápida de presupuestos.",
      "Creé una experiencia móvil intuitiva enfocada en la búsqueda rápida de ítems y el envío de cotizaciones.",
    ],
    techStack: ["Flutter", "Firebase", "Diseño UI/UX", "App Móvil"],
    categories: ["Diseño de Producto", "App Móvil", "UX Research"],
    link: "/projects/cotiznow",
  },
];

export const educationEs = {
  degree: "Ingeniería de Sistemas",
  institution: "Universidad Popular del Cesar",
  period: "2020 – Presente",
  expectedGraduation: "Graduación esperada: Junio 2027",
  highlights: [
    "Especialización en Desarrollo de Software.",
    "Ponente invitada en la universidad sobre temas de desarrollo de software.",
  ],
};

export const certificationsEs = [
  {
    title: "Construcción de Bases de Datos MySQL",
    issuer: "SENA",
  },
  {
    title: "CISCO CCNA: Introducción a Redes y Fundamentos de Networking",
    issuer: "CISCO",
  },
  {
    title: "Fundamentos de Python y Ciberseguridad",
    issuer: "CISCO",
  },
  {
    title: "Unity Essentials Pathway",
    issuer: "Unity",
  },
  {
    title:
      "Especialización Frontend y Móvil: React.js, Next.js, React Native, TypeScript, MongoDB",
    issuer: "Especialización",
  },
];

export const skillGroupsEs = [
  {
    category: "Desarrollo Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "React Hooks",
      "React Router",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Desarrollo Móvil",
    skills: ["React Native", "Flutter"],
  },
  {
    category: "Pruebas y Calidad",
    skills: ["Jest", "Unit Testing", "Playwright", "Accesibilidad Web (a11y)"],
  },
  {
    category: "Backend y Bases de Datos",
    skills: [
      "Firebase (Auth, Firestore)",
      ".NET Core",
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "SQL",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    category: "Herramientas y DevOps",
    skills: ["Git", "GitHub", "Vercel", "Docker", "AWS", "Jira"],
  },
];

export const languagesEs = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Intermedio" },
];

export function getPortfolioData(lang: Language) {
  if (lang === "es") {
    return {
      experiences: experiencesEs,
      services: servicesEs,
      projects: projectsEs,
      education: educationEs,
      certifications: certificationsEs,
      skillGroups: skillGroupsEs,
      languages: languagesEs,
    };
  }
  return {
    experiences,
    services,
    projects,
    education,
    certifications,
    skillGroups,
    languages,
  };
}
