/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, projects, resume, or experience.
 * Any optional field set to `null` or `""` is cleanly hidden in the UI.
 */

export const siteConfig = {
  name: 'Abhiram Samala',
  brandMark: 'ABHIRAM',
  initials: 'AS',
  role: 'Full Stack Developer',
  heroLabel: 'Engineering Student · Full Stack Developer',
  heroSummary:
    'I build clean, responsive web applications, thoughtful user interfaces, and API-integrated solutions using modern full-stack tools.',
  resumeUrl: null, // Add e.g. '/Abhiram_Samala_Resume.pdf' once ready
  email: 'abhiramsamala27@gmail.com',
  githubUrl: 'https://github.com/abhiramsamala27',
  linkedinUrl: null, // Add your LinkedIn profile URL when ready
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#journey' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const aboutContent = {
  heading: 'About Me',
  paragraphs: [
    'I am Abhiram Samala, an engineering student and Full Stack Developer who enjoys turning ideas into practical, reliable web applications.',
    'I started learning programming with C and C++ after 10th grade, added Python and Java along the way, and now build across React, Node.js, Flask, PHP, and modern databases.',
    'Through personal projects and my online internship at Thiranex, I learned how to ship clean interfaces, solve real problems, and deliver work on time.',
    'Right now, I focus on UI/UX enhancement, theme refinement, and API integration while preparing for software engineering internships and junior developer roles.',
  ],
  highlights: [
    {
      label: 'Current Focus',
      value: 'UI/UX, Themes & APIs',
    },
    {
      label: 'Availability',
      value: 'Open to Internships & Junior Roles',
    },
  ],
};

export const journeySteps = [
  {
    step: '01',
    stage: 'After 10th',
    title: 'First Steps in Programming',
    description:
      'Started my coding foundation by learning C and C++ programming, focusing on core logic, syntax, and problem-solving fundamentals.',
    tags: ['C', 'C++', 'Logic Building'],
  },
  {
    step: '02',
    stage: '11th Grade',
    title: 'Exploring Python',
    description:
      'Learned Python to write cleaner, faster scripts and strengthen my understanding of data handling and structured programming.',
    tags: ['Python', 'Scripting'],
  },
  {
    step: '03',
    stage: 'After 12th',
    title: 'Object-Oriented Foundations',
    description:
      'Attended Java classes to build a solid grasp of object-oriented programming concepts and typed application structure.',
    tags: ['Java', 'OOP'],
  },
  {
    step: '04',
    stage: 'Engineering Begins',
    title: 'Applying Skills to Real Projects',
    description:
      'Started turning theory into working software, including a Rock Paper Scissors game and a PHP-based fitness class booking website connected to MySQL.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    step: '05',
    stage: '2nd Year',
    title: 'AI-Assisted Development',
    description:
      'Adopted AI-assisted development ("vibe coding") to accelerate prototyping, explore full-stack architectures, and ship web apps and websites faster.',
    tags: ['AI Tools', 'React', 'Node.js', 'Full Stack'],
  },
  {
    step: '06',
    stage: 'Thiranex Internship',
    title: 'Delivering Under Real Deadlines',
    description:
      'Completed an online internship at Thiranex, building websites and learning how to plan, execute, and deliver work quickly and on time.',
    tags: ['Web Development', 'Delivery', 'Team Workflow'],
  },
  {
    step: '07',
    stage: 'Now',
    title: 'Refining Craft & Integration',
    description:
      'Focusing on website UI/UX enhancement, consistent light/dark theme refinement, responsive design, and reliable REST API integration.',
    tags: ['UI/UX', 'Themes', 'REST APIs', 'Accessibility'],
  },
];

export const skillGroups = [
  {
    category: 'Languages',
    iconName: 'code',
    skills: ['C', 'C++', 'Python', 'Java', 'PHP', 'JavaScript'],
  },
  {
    category: 'Web',
    iconName: 'globe',
    skills: [
      'HTML',
      'CSS',
      'React',
      'Vite',
      'Tailwind CSS',
      'Bootstrap',
      'Node.js',
      'Express.js',
      'Flask',
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'Responsive Design',
    ],
  },
  {
    category: 'APIs',
    iconName: 'plug',
    skills: [
      'REST APIs',
      'API Integration',
      'Axios',
      'JWT Authentication',
      'Socket.io',
      'Firebase',
    ],
  },
  {
    category: 'Tools',
    iconName: 'wrench',
    skills: [
      'Git',
      'GitHub',
      'Vercel',
      'Render',
      'Railway',
      'AI-Assisted Development',
    ],
  },
];

export const projects = [
  {
    id: 'mock-test-platform',
    title: 'Mock Test Platform',
    type: 'Full Stack Assessment App',
    status: null,
    image: '/projects/mocktest.jpg',
    imageAlt: 'Mock Test Platform login screen for Mock Assessment',
    imageWidth: 1200,
    imageHeight: 570,
    mobileMockup: false,
    problem:
      'Provides a structured online platform where candidates can take mock assessments and admins can manage access cleanly.',
    features: [
      'Participant sign-in and dynamic quiz flow',
      'Admin access view backed by a REST API',
      'JWT authentication and bcrypt password security',
      'Email workflow support with Nodemailer',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    role: 'Full Stack Developer',
    liveUrl: 'https://quiz-site-sigma.vercel.app/',
    githubUrl: 'https://github.com/abhiramsamala27/quiz-site',
  },
  {
    id: 'medtrack-pro',
    title: 'MedTrack Pro',
    type: 'Full Stack Healthcare App',
    status: null,
    image: '/projects/medtrack.jpg',
    imageAlt: 'MedTrack Pro dashboard showing consistency score and daily schedule',
    imageWidth: 1200,
    imageHeight: 570,
    mobileMockup: false,
    problem:
      'Makes it easier to stay consistent with daily medication schedules through clear tracking and simple reminders.',
    features: [
      'Daily medication schedule with taken and missed tracking',
      'Consistency score and adherence streak overview',
      'Weekly performance summary dashboard',
      'Authenticated sessions using Flask-Login and SQLAlchemy',
    ],
    tech: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Firebase Admin', 'HTML/CSS'],
    role: 'Full Stack Developer',
    liveUrl: 'https://medtrack-backend-zqbl.onrender.com/',
    githubUrl: 'https://github.com/abhiramsamala27/medtrack-backend',
  },
  {
    id: 'task-manager',
    title: 'Task Master',
    type: 'Real-Time Task Manager',
    status: null,
    image: null,
    imageAlt: '',
    imageWidth: null,
    imageHeight: null,
    mobileMockup: false,
    problem:
      'Helps users organize daily tasks and deadlines with instant updates across open browser tabs.',
    features: [
      'Real-time task synchronization with Socket.io',
      'JWT authentication with bcrypt password hashing',
      'Calendar view organized by due date',
      'Responsive dark glassmorphism interface',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    role: 'Full Stack Developer',
    liveUrl: 'https://taskmanager-ten-rho.vercel.app/',
    githubUrl: 'https://github.com/abhiramsamala27/taskmanager',
  },
  {
    id: 'circuitbay',
    title: 'CircuitBay',
    type: 'MERN E-Commerce Store',
    status: null,
    image: null,
    imageAlt: '',
    imageWidth: null,
    imageHeight: null,
    mobileMockup: false,
    problem:
      'Delivers a structured online storefront for browsing electronics with a dedicated REST API backend.',
    features: [
      'Multi-page React frontend with client-side routing',
      'Express and MongoDB REST API with Mongoose models',
      'JWT-based authentication and bcryptjs hashing',
      'Database seeding script for quick product setup',
    ],
    tech: ['React', 'Bootstrap', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    role: 'Full Stack Developer',
    liveUrl: 'https://circuit-bay-6nvq.vercel.app/',
    githubUrl: 'https://github.com/abhiramsamala27/circuitBay',
  },
  {
    id: 'fitness-booking',
    title: 'Fitness Class Booking Website',
    type: 'PHP & MySQL Web App',
    status: null,
    image: null,
    imageAlt: '',
    imageWidth: null,
    imageHeight: null,
    mobileMockup: false,
    problem:
      'Allows visitors to browse available fitness classes and submit bookings saved directly to a MySQL database.',
    features: [
      'Dynamic class schedule loaded from MySQL',
      'Class booking form using prepared SQL statements',
      'Dedicated pages for home, classes, bookings, and contact',
      'Built as an early engineering web development project',
    ],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS'],
    role: 'Full Stack Developer',
    liveUrl: null,
    githubUrl: 'https://github.com/abhiramsamala27/fitnesclass-booking-site',
  },
  {
    id: 'saree-finance',
    title: 'Saree Business Finance Manager',
    type: 'Mobile Business App',
    status: 'In Progress',
    image: '/projects/saree-finance.jpg',
    imageAlt: 'Saree Business Finance Manager mobile app concept screen',
    imageWidth: 640,
    imageHeight: 640,
    mobileMockup: true,
    problem:
      'Designed to replace manual bookkeeping for a traditional saree business with clear collection and expense visibility.',
    features: [
      'Daily collection, expense, and net profit tracking',
      '6-month revenue comparison chart view',
      'Customer logs and pending bill alerts',
      'Clean mobile-first interface built for quick entry',
    ],
    tech: ['Flutter', 'Dart', 'Firebase'],
    role: 'Mobile App Developer',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors Game',
    type: 'Interactive Browser Mini-Project',
    status: null,
    image: null,
    imageAlt: '',
    imageWidth: null,
    imageHeight: null,
    mobileMockup: false,
    problem:
      'A college mini-project applying core JavaScript logic and DOM manipulation to an interactive browser game.',
    features: [
      'Player vs. computer rounds with instant result logic',
      'Live scoreboard and reset button',
      'Accessible live status updates using aria-live',
      'Zero dependencies — pure HTML, CSS, and JavaScript',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    role: 'Frontend Developer',
    liveUrl: null,
    githubUrl: 'https://github.com/abhiramsamala27/Rock-Paper-Scissors',
  },
];

export const experience = [
  {
    company: 'Thiranex',
    role: 'Web Development Intern',
    mode: 'Online Internship',
    duration: null, // Add exact duration e.g. 'Month Year – Month Year' when ready
    summary:
      'Worked on building websites remotely while strengthening execution speed, organization, and practical delivery habits.',
    responsibilities: [
      'Built responsive websites following task requirements and clean layout practices.',
      'Iterated quickly on UI structure and presentation to keep pages clear and usable.',
      'Managed tasks independently in a remote workflow to meet deadlines.',
    ],
    lessons: [
      'Learned how to deliver functional work quickly and reliably on time.',
      'Improved focus on clarity, responsiveness, and practical user-facing polish.',
    ],
  },
];

export const services = [
  {
    iconName: 'layout',
    title: 'Responsive Websites',
    description:
      'Mobile-first, fast-loading websites that adapt cleanly across phones, tablets, and desktop screens.',
  },
  {
    iconName: 'sparkles',
    title: 'UI/UX Enhancement',
    description:
      'Improving visual hierarchy, spacing, readability, and navigation so existing sites feel clearer and more polished.',
  },
  {
    iconName: 'palette',
    title: 'Theme Refinement',
    description:
      'Designing consistent light and dark themes with balanced color tokens, typography, and accessible contrast.',
  },
  {
    iconName: 'plug',
    title: 'API Integration',
    description:
      'Connecting frontends cleanly to REST APIs, handling loading and error states, and keeping secrets out of client code.',
  },
];
