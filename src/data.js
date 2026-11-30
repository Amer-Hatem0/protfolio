// All portfolio content lives here. Edit this file to update the site.
import photo from './component/Home/pp.png';
import imgRestaurant from './component/Protfolio/rest.png';
import imgBakery from './component/Protfolio/bakery.png';
import imgRamadan from './component/Protfolio/ramadan.png';
import imgSocial from './component/Protfolio/Screenshot 2023-08-23 131459.png';
import imgTemplate from './component/Protfolio/pro.png';
import imgNews from './component/Protfolio/ssScreenshot 2023-08-23 133528.png';
import imgTicket from './component/Protfolio/7.png';
import imgPaint from './component/Protfolio/8.png';
import imgBazar from './component/Protfolio/9.png';
import imgHope from './component/Protfolio/10.png';
import imgHospital from './component/Protfolio/11.png';

export const profile = {
  name: 'Amer Hatem Hussein',
  shortName: 'Amer Hatem',
  role: 'Full-Stack Developer',
  photo,
  location: 'Ramallah, Palestine',
  email: 'amerhatem01@gmail.com',
  phone: '+970 569 691 385',
  whatsapp: 'https://wa.me/970569691385',
  github: 'https://github.com/Amer-Hatem0',
  linkedin: 'https://www.linkedin.com/in/amer-hatem/',
  facebook: 'https://www.facebook.com/AMeRHATeM20',
  cv: 'https://drive.google.com/file/d/1zErKNuIwb9rlTmZ-pEvG2HXFTL01OyaF/view?usp=sharing',
  languages: 'Arabic, English',
  nationality: 'Palestinian',
  intro:
    'I build web platforms and mobile apps that businesses run on every day, from real-time taxi tracking to driving-school, clinic and municipal systems.',
  about: [
    'I am a Full-Stack Developer at Zone Technologies in Ramallah and a Computer Engineering graduate from An-Najah National University. I work across the whole stack: React and Next.js on the front end, Node.js, ASP.NET Core and PHP on the back end, relational databases underneath, and Flutter when the product needs to live on a phone.',
    'Most of what I build handles requests, documents, payments and the people who process them. I care about secure APIs, role-based access, clear status tracking and notifications that reach people on WhatsApp and SMS, because that is what turns a system into something staff actually use.',
  ],
};

export const stats = [
  { value: '1+', label: 'Year of professional experience' },
  { value: '18', label: 'Projects built' },
  { value: '5', label: 'Systems in real use' },
  { value: '2', label: 'App stores published on' },
];

export const experience = [
  {
    role: 'Full-Stack Developer',
    org: 'Zone Technologies',
    place: 'Ramallah, on-site',
    period: 'Jan 2026 – Present',
    current: true,
    points: [
      'Build and maintain live systems including Mirsal, a real-time taxi tracking and dispatch platform, and Madeenaty, the waste management system for Ramallah Municipality.',
      'Built and published the Auto Mirsal Flutter app on Google Play and the App Store, with Firebase push notifications.',
      'Turn client requirements into specifications and user stories, and automate workflows with SMS and WhatsApp notifications.',
      'Review code, read and document existing code, test APIs with Postman, manage backups and monitor production systems.',
      'Work with external partners such as hosting and messaging providers, present projects to clients and train their staff.',
    ],
    tags: ['React', 'Node.js', 'Flutter', 'Firebase', 'WebSockets', 'ClickUp', 'Claude Code'],
  },
  {
    role: 'Backend .NET Developer Intern',
    org: 'Ideal Software Design',
    place: 'Remote, United Arab Emirates',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Worked on real-world backend development with ASP.NET Core, SQL Server, REST APIs and Clean Architecture.',
      'Debugged issues, developed features and integrated backend services in a production-grade system, using Razor Pages, role-based access, CI/CD and AWS (EC2, S3).',
    ],
    tags: ['ASP.NET Core', 'SQL Server', 'EF Core', 'JWT', 'AWS'],
  },
  {
    role: 'Bodybuilding Coach',
    org: 'Freelance',
    place: 'Palestine',
    period: '',
    points: [
      'Coached clients with tailored workouts and nutrition plans, form correction and progress tracking.',
    ],
    tags: [],
  },
];

export const education = [
  {
    title: 'B.Sc. in Computer Engineering',
    org: 'An-Najah National University',
    period: 'Sep 2020 – Jun 2025',
    note: 'Graduation project: SHES Hospital Management System.',
  },
  {
    title: 'Full-Stack Web Development Program',
    org: 'Knowledge Academy',
    period: 'Dec 2022 – Dec 2023',
    note: 'Comprehensive program covering front end, back end and databases.',
  },
  {
    title: 'High School (Tawjihi)',
    org: 'Omar Bin Al-Khattab Secondary School',
    period: 'GPA 95.6',
    note: '',
  },
];

export const certificates = [
  {
    name: 'Mastering ASP.NET Core: Concepts to Production-Ready APIs',
    org: 'Metigator',
    year: '2025',
    href: 'https://drive.google.com/file/d/1sfuQ1G9n1H0YOkgjBOLTZ6x4EU2q0nah/view',
  },
  {
    name: 'Backend Development with ASP.NET',
    org: 'Knowledge Academy',
    year: '2024',
    href: 'https://drive.google.com/file/d/1dmXLCR8lLFg0sq2T4aWG8C26FG6i-wL9/view',
  },
  {
    name: 'Frontend Development with React.js',
    org: 'Knowledge Academy',
    year: '2024',
    href: 'https://drive.google.com/file/d/1dlfbbqM4lz_yNGeSXRV6QGVJBdw0SvEB/view',
  },
];

export const projectCategories = ['All', 'Professional', 'Full Stack', 'Backend', 'Frontend'];

export const projects = [
  {
    category: 'Professional',
    title: 'Al-Nokhbah',
    kind: 'Driving school management platform',
    status: 'Live',
    icon: 'fa-solid fa-car-side',
    description:
      'A CRM-style platform that runs a driving school end to end: students register, submit requests, upload documents and follow their status, while staff manage lessons, payments and reports.',
    points: [
      'Role-based dashboards for owners, admins, instructors and students',
      'Pulls exam results from the Ministry of Transport website automatically',
      'Arabic theory-exam practice bank for multiple license types',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'MariaDB'],
    links: [{ label: 'Visit site', href: 'https://al-nokhbah.site/' }],
  },
  {
    category: 'Professional',
    title: 'Mirsal & Auto Mirsal',
    kind: 'Real-time taxi tracking and dispatch',
    status: 'On Google Play & App Store',
    icon: 'fa-solid fa-taxi',
    description:
      'A dispatch platform for taxi offices with live vehicle locations, plus the Auto Mirsal mobile app I built and published on both stores.',
    points: [
      'Call log, trip history, analytics and driver activity monitoring',
      'Live location updates over WebSockets and Firebase',
      'Flutter app with push notifications for Android and iOS',
    ],
    stack: ['React', 'Node.js', 'Svelte', 'Flutter', 'Firebase', 'WebSockets'],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.zone.AutoMirsal1' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/auto-mirsal-new/id6756227953' },
    ],
  },
  {
    category: 'Professional',
    title: 'Al Amal Care',
    kind: 'Beauty center management system',
    status: 'In daily use',
    icon: 'fa-solid fa-spa',
    description:
      'An Arabic operations system a beauty center uses every day for clients, appointments, invoices, packages, inventory, staff attendance, payroll, expenses and reports.',
    points: [
      'PHP and MySQL REST back end with token auth and roles',
      'Audit logging and automatic database migrations',
      'Before/after photo timeline, PDF invoices, installable PWA',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'PWA'],
    links: [],
  },
  {
    category: 'Professional',
    title: 'Madeenaty',
    kind: 'Waste management for Ramallah Municipality',
    status: 'Built at Zone',
    icon: 'fa-solid fa-truck',
    description:
      'The waste management system for Ramallah Municipality, covering the landfill, vehicles and containers, collection routes and daily operations.',
    points: ['Vehicle and container management with real-time tracking', 'Route planning and operational reporting'],
    stack: ['Real-time tracking', 'Route planning', 'Reporting'],
    links: [],
  },
  {
    category: 'Professional',
    title: 'GymSaaS',
    kind: 'Multi-tenant SaaS for gyms',
    icon: 'fa-solid fa-dumbbell',
    description:
      'A gym management product where each gym gets its own isolated workspace, with four role-based dashboards across more than 40 pages.',
    points: [
      'Super admin, admin, trainer and member dashboards with access checked per role',
      'Claude API for workout and meal plans, body analysis and churn prediction',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Claude API'],
    links: [],
  },
  {
    category: 'Full Stack',
    title: 'SHES Hospital Management System',
    kind: 'Graduation project',
    image: imgHospital,
    description: 'Hospital system with RESTful APIs, JWT authentication, role-based access and real-time notifications.',
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'React', 'Azure'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/Software-Graduate-Project', code: true }],
  },
  {
    category: 'Full Stack',
    title: 'HopeConnect',
    kind: 'Orphan support platform, top 3 course project',
    image: imgHope,
    description: 'Donations with Stripe, PDF and Excel reports, file uploads and volunteer scheduling with Google Maps.',
    stack: ['Node.js', 'Express', 'MySQL', 'Stripe'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/HopeConnect', code: true }],
  },
  {
    category: 'Full Stack',
    title: 'Point of Sale System',
    kind: 'IT and marketing services platform',
    icon: 'fa-solid fa-cash-register',
    description: 'Real-time data, media uploads, analytics and multilingual support.',
    stack: ['ASP.NET Core', 'React', 'Supabase', 'MySQL'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/POS', code: true }],
  },
  {
    category: 'Backend',
    title: 'Employee Management System',
    kind: 'REST API with cloud deployment',
    icon: 'fa-solid fa-users-gear',
    description: 'S3 file uploads, Serilog logging, Swagger docs and CI/CD to EC2 through GitHub Actions.',
    stack: ['ASP.NET Core', 'AWS S3/EC2', 'GitHub Actions'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/EmployeeManagementSystem', code: true }],
  },
  {
    category: 'Backend',
    title: 'Ticket Management System',
    kind: 'Support ticket API',
    image: imgTicket,
    description: 'Ticket management REST API built on ASP.NET Core with a SQL Server database.',
    stack: ['ASP.NET Core', 'SQL Server'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/API_PRO', code: true }],
  },
  {
    category: 'Backend',
    title: 'Bazar.com Bookstore',
    kind: 'Distributed microservices',
    image: imgBazar,
    description: 'Containerized services with in-memory caching that cut response times by 40%.',
    stack: ['Python', 'Flask', 'SQLite', 'Docker'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/DOS_project', code: true }],
  },
  {
    category: 'Backend',
    title: 'Paint Company Website',
    kind: 'Company site with admin dashboard',
    image: imgPaint,
    description: 'Content management dashboard and team showcase.',
    stack: ['ASP.NET MVC', 'SQL Server'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/Project-MVC', code: true }],
  },
  {
    category: 'Frontend',
    title: 'SocialBook',
    kind: 'Social network interface',
    image: imgSocial,
    description: 'Feed, stories, friend requests and chat, on a PHP and MySQL back end.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    links: [
      { label: 'Live demo', href: 'https://bejewelled-smakager-c2041c.netlify.app' },
      { label: 'Code', href: 'https://github.com/Amer-Hatem0/Social_Book', code: true },
    ],
  },
  {
    category: 'Frontend',
    title: 'AH News',
    kind: 'News website',
    image: imgNews,
    description: 'Pulls live headlines from public news APIs, built to work well on phones.',
    stack: ['React', 'REST APIs'],
    links: [{ label: 'Code', href: 'https://github.com/Amer-Hatem0/AHNews', code: true }],
  },
  {
    category: 'Frontend',
    title: 'French Restaurant',
    kind: 'Restaurant landing page',
    image: imgRestaurant,
    description: 'Responsive restaurant site with menu and booking sections.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Live demo', href: 'https://startling-florentine-6abb58.netlify.app/' }],
  },
  {
    category: 'Frontend',
    title: 'Family Bakery',
    kind: 'Bakery website',
    image: imgBakery,
    description: 'Multi-section bakery site with products and contact.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Live demo', href: 'https://lustrous-zabaione-546e20.netlify.app/' }],
  },
  {
    category: 'Frontend',
    title: 'Ramadan Schedule',
    kind: 'Daily prayer and fasting times',
    image: imgRamadan,
    description: 'Arabic and English page showing the daily Ramadan schedule.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Live demo', href: 'https://frabjous-sopapillas-465a72.netlify.app/' }],
  },
  {
    category: 'Frontend',
    title: 'Personal Portfolio Template',
    kind: 'Designer portfolio',
    image: imgTemplate,
    description: 'One-page portfolio template with about, services and contact sections.',
    stack: ['HTML', 'CSS', 'Bootstrap'],
    links: [{ label: 'Live demo', href: 'https://starlit-pithivier-25dcd2.netlify.app/' }],
  },
];

export const skills = [
  {
    title: 'Frontend',
    icon: 'fa-solid fa-display',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'Zustand', 'Vue.js', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS', 'Blazor'],
  },
  {
    title: 'Backend',
    icon: 'fa-solid fa-server',
    items: ['Node.js', 'Express', 'C#', 'ASP.NET Core', 'ASP.NET MVC', 'Razor Pages', 'Web API', 'Minimal API', 'PHP', 'Laravel', 'Python (Flask)', 'EF Core', 'LINQ', 'FluentValidation', 'API Versioning', 'CQRS'],
  },
  {
    title: 'Mobile',
    icon: 'fa-solid fa-mobile-screen',
    items: ['Flutter', 'Firebase', 'Push notifications', 'Google Play publishing', 'App Store publishing'],
  },
  {
    title: 'Databases',
    icon: 'fa-solid fa-database',
    items: ['SQL Server', 'MySQL', 'MariaDB', 'PostgreSQL', 'SQLite', 'MongoDB', 'Firestore', 'Prisma', 'Supabase'],
  },
  {
    title: 'Security & APIs',
    icon: 'fa-solid fa-shield-halved',
    items: ['RESTful APIs', 'OpenAPI / Swagger', 'JWT', 'OAuth', 'ASP.NET Identity', 'Firebase Auth', 'Role-based access', 'Audit logging', 'Rate limiting'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'fa-solid fa-cloud',
    items: ['Docker', 'Docker Compose', 'GitHub Actions (CI/CD)', 'Azure', 'AWS (EC2, S3)', 'Linux', 'cPanel', 'Backups & monitoring', 'Serilog', 'Seq', 'OpenTelemetry', 'Health checks', 'Caching'],
  },
  {
    title: 'Integrations',
    icon: 'fa-solid fa-plug',
    items: ['WhatsApp notifications', 'SMS gateways', 'Stripe', 'Google Maps', 'WebSockets', 'Claude API'],
  },
  {
    title: 'Architecture & Workflow',
    icon: 'fa-solid fa-diagram-project',
    items: ['Clean Architecture', 'Repository Pattern', 'SOLID', 'Microservices (basics)', 'Git & GitHub', 'Postman', 'Code review', 'User stories', 'ClickUp', 'Claude Code'],
  },
];
