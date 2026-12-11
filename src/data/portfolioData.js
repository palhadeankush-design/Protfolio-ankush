/**
 * Central Portfolio Configuration
 * --------------------------------------------------------------------------
 * Update your personal info, profile photo, resume path, projects, skills,
 * education timeline, and contact details in this single file.
 */

export const personalInfo = {
  name: 'Ankush Palhade',
  firstName: 'Ankush',
  role: 'IT Engineering Student & Aspiring Software Developer',
  college: 'PCET NMIET, Pune',
  degree: 'B.E. Information Technology',
  academicYear: 'Third Year',
  location: 'Pune, Maharashtra, India',
  heroHeading: "Hi, I'm Ankush Palhade.",
  heroSubtitle: 'Building Digital Experiences Through Code & Creativity.',
  heroIntro:
    'A Third-Year B.E. Information Technology student at PCET NMIET, Pune, crafting responsive full-stack web applications and exploring modern software engineering and emerging technologies.',

  // Replace with your own photo at /public/images/your-photo.jpg and update the path below
  profileImage: '/images/ankush-profile.jpg',
  profileImageAlt: 'Ankush Palhade portrait',
  isProfilePlaceholder: false,

  // Replace /public/resume/Ankush_Palhade_Resume.pdf with your final resume PDF
  resumeUrl: '/resume/Ankush_Palhade_Resume.pdf',
  resumeFileName: 'Ankush_Palhade_Resume.pdf',

  email: 'palhadeankush313@gmail.com',
  isEmailPlaceholder: false,

  socials: {
    github: 'https://github.com/palhadeankush-design',
    linkedin: 'https://www.linkedin.com/in/ankush-palhade-969240347/',
  },
};

export const aboutContent = {
  headline: 'Engineering clean, purposeful software with a curiosity for what comes next.',
  paragraphs: [
    "I'm Ankush Palhade, a Third-Year Information Technology Engineering student at PCET NMIET, Pune. My focus lies in transforming ideas into reliable, intuitive, and visually refined web applications.",
    'From crafting responsive frontends in React.js and modern CSS to building backend services with Node.js, Express, and MongoDB, I enjoy understanding how every layer of a software system works together.',
    'Outside of coursework, I spend time sharpening my algorithmic problem-solving skills in Java and Python while continuously exploring Cloud Computing, Machine Learning, and modern developer tooling.',
  ],
};

export const skillCategories = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Responsive interfaces, modern styling, and component-driven web UIs.',
    accent: 'from-rose-500/20 to-red-600/20',
    iconName: 'Layout',
    items: [
      { name: 'HTML', tag: 'Markup' },
      { name: 'CSS', tag: 'Styling' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'React.js', tag: 'UI Library' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'RESTful server logic, middleware architecture, and API design.',
    accent: 'from-red-500/20 to-orange-500/20',
    iconName: 'Server',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'Framework' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Document-oriented and relational data modeling and querying.',
    accent: 'from-pink-500/20 to-rose-600/20',
    iconName: 'Database',
    items: [
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'MySQL', tag: 'Relational SQL' },
    ],
  },
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core object-oriented programming, scripting, and problem solving.',
    accent: 'from-rose-400/20 to-red-500/20',
    iconName: 'Code2',
    items: [
      { name: 'Java', tag: 'OOP & DSA' },
      { name: 'Python', tag: 'Scripting & ML' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Version control workflows, collaboration, and development environment.',
    accent: 'from-red-500/20 to-rose-500/20',
    iconName: 'Wrench',
    items: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'IDE' },
    ],
  },
  {
    id: 'other',
    category: 'Other',
    description: 'Emerging domains I am actively studying and building toward.',
    accent: 'from-orange-500/20 to-rose-500/20',
    iconName: 'Sparkles',
    items: [
      { name: 'Cloud Computing', tag: 'Infrastructure' },
      { name: 'Machine Learning', tag: 'AI Foundations' },
    ],
  },
];

/**
 * Projects Configuration
 * --------------------------------------------------------------------------
 * Add future projects by adding objects or replacing the editable slots below.
 * Set `isPlaceholder: false` and fill in `githubUrl` when publishing a new project.
 */
export const projectsData = [
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    badge: 'Featured Project',
    category: 'Web Development',
    featured: true,
    isPlaceholder: false,
    image: '/images/wanderlust-preview.jpg',
    summary:
      'A modern web development project designed around destination discovery and curated travel experiences, featuring clean responsive interfaces, structured data handling, and intuitive navigation.',
    highlights: [
      'Responsive dark & editorial card-based destination browsing experience',
      'Modular frontend and backend structure engineered for maintainability',
      'Designed with scalability in mind for listings, reviews, and user workflows',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    // Replace with the exact repository URL once published (e.g. https://github.com/palhadeankush-design/wanderlust)
    githubUrl: 'https://github.com/palhadeankush-design',
    githubLabel: 'GitHub Profile & Code',
  },
  {
    id: 'project-slot-2',
    title: 'Upcoming Project 02',
    badge: 'Editable Slot',
    category: 'Full-Stack / React',
    featured: false,
    isPlaceholder: true,
    image: null,
    summary:
      'Template slot ready for your next full-stack or React.js build. Edit src/data/portfolioData.js to add a cover image, description, tech stack tags, and your repository link.',
    highlights: [
      'Swap title, summary, and cover image in portfolioData.js',
      'Set isPlaceholder: false to automatically update your project counter',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/palhadeankush-design',
    githubLabel: 'View GitHub Profile',
  },
  {
    id: 'project-slot-3',
    title: 'Upcoming Project 03',
    badge: 'Editable Slot',
    category: 'Python / ML / Cloud',
    featured: false,
    isPlaceholder: true,
    image: null,
    summary:
      'Reserved showcase card for an upcoming Java, Python, Cloud Computing, or Machine Learning project. Customize tags and repository URL in src/data/portfolioData.js.',
    highlights: [
      'Supports custom project thumbnails in /public/images/',
      'Automatically styled with glassmorphism and hover spotlight effects',
    ],
    tags: ['Python', 'Java', 'Machine Learning'],
    githubUrl: 'https://github.com/palhadeankush-design',
    githubLabel: 'View GitHub Profile',
  },
];

export const educationTimeline = [
  {
    id: 'be-it',
    period: 'Third Year • Currently Pursuing',
    degree: 'B.E. Information Technology',
    institution: 'PCET NMIET, Pune',
    location: 'Pune, Maharashtra',
    description:
      'Pursuing a Bachelor of Engineering in Information Technology, building strong foundations in software development, web technologies, databases, object-oriented programming, and emerging computing domains.',
    coursework: [
      'Web Development',
      'Database Management (MySQL & MongoDB)',
      'Java & Python Programming',
      'Cloud & Machine Learning Foundations',
    ],
    current: true,
  },
];

export const getPortfolioStats = () => {
  const activeProjectsCount = projectsData.filter((project) => !project.isPlaceholder).length;
  const totalTechnologiesCount = skillCategories.reduce(
    (acc, category) => acc + category.items.length,
    0
  );

  return [
    {
      id: 'year',
      label: 'Engineering Student',
      value: '3rd Year',
      detail: 'Undergraduate Journey',
    },
    {
      id: 'branch',
      label: 'Branch',
      value: 'Information Technology',
      detail: 'PCET NMIET, Pune',
    },
    {
      id: 'projects',
      label: 'Featured Projects',
      value: String(activeProjectsCount).padStart(2, '0'),
      detail: 'Wanderlust + Editable Slots',
    },
    {
      id: 'technologies',
      label: 'Technologies',
      value: String(totalTechnologiesCount).padStart(2, '0'),
      detail: 'Across 6 Core Domains',
    },
  ];
};
