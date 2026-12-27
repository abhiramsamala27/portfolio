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
  heroLabel: 'Engineering Student',
  heroHeadlinePrefix: 'Abhiram Samala.',
  heroHeadlineBody: 'I build full-stack web apps with React, Node.js and Flask.',
  heroSummary:
    'Focused on shipping reliable products end-to-end — from database schemas and APIs to responsive interfaces — while looking for software engineering internships and junior developer roles.',
  resumeUrl: null, // Place PDF in public/Abhiram_Samala_Resume.pdf and set '/Abhiram_Samala_Resume.pdf'
  email: 'abhiramsamala27@gmail.com',
  githubUrl: 'https://github.com/abhiramsamala27',
  linkedinUrl: null, // Add your LinkedIn profile URL when ready
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  navLinks: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const aboutContent = {
  heading: 'About Me',
  paragraphs: [
    'I am an engineering student who learns by building real software from backend logic and databases through to the user interface. I started with C and C++ after 10th grade, added Python and Java, and applied those fundamentals across web projects and my online internship at Thiranex.',
    'I use AI tools to prototype faster, and I review and debug what they produce. Right now, I am deepening my full-stack engineering fundamentals while preparing for software engineering internships and junior developer roles.',
  ],
  highlights: [
    {
      label: 'Current Focus',
      value: 'Full-stack engineering fundamentals, clean UI/UX, and reliable APIs.',
    },
    {
      label: 'Availability',
      value: 'Open to software engineering internships and junior developer roles.',
    },
  ],
};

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
    category: 'Full Stack',
    status: null,
    image: '/projects/mocktest.jpg',
    imageAlt: 'Mock Test Platform login screen for Mock Assessment',
    imageWidth: 1200,
    imageHeight: 570,
    mobileMockup: false,
    problem:
      'Provides a structured online platform where candidates can take mock assessments and admins can manage access cleanly.',
    challenge: null, // Add: problem you hit and how you solved it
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
    category: 'Full Stack',
    status: null,
    image: '/projects/medtrack.jpg',
    imageAlt: 'MedTrack Pro dashboard showing consistency score and daily schedule',
    imageWidth: 1200,
    imageHeight: 570,
    mobileMockup: false,
    problem:
      'Makes it easier to stay consistent with daily medication schedules through clear tracking and simple reminders.',
    challenge: null, // Add: problem you hit and how you solved it
    features: [
      'Daily medication schedule with taken and missed tracking',
      'Consistency score and adherence streak overview',
      'Weekly performance summary dashboard',
      'Authenticated sessions using Flask-Login and SQLAlchemy',
      'Companion Flutter app in the medication_app folder (Provider, SQLite, local notifications, WebView)',
    ],
    tech: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Firebase Admin', 'Flutter'],
    role: 'Full Stack Developer',
    liveUrl: 'https://medtrack-backend-zqbl.onrender.com/',
    githubUrl: 'https://github.com/abhiramsamala27/medtrack-backend',
  },
  {
    id: 'task-manager',
    title: 'Task Master',
    type: 'Real-Time Task Manager',
    category: 'Full Stack',
    status: null,
    image: '/projects/taskmanager.jpg',
    imageAlt: 'Task Master dark Kanban and calendar workspace preview',
    imageWidth: 1200,
    imageHeight: 675,
    mobileMockup: false,
    problem:
      'Helps users organize daily tasks and deadlines with instant updates across open browser tabs.',
    challenge: null, // Add: problem you hit and how you solved it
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
    category: 'Full Stack',
    status: null,
    image: '/projects/circuitbay.jpg',
    imageAlt: 'CircuitBay modern electronics storefront preview',
    imageWidth: 1200,
    imageHeight: 675,
    mobileMockup: false,
    problem:
      'Delivers a structured online storefront for browsing electronics with a dedicated REST API backend.',
    challenge: null, // Add: problem you hit and how you solved it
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
    category: 'Full Stack',
    status: null,
    image: '/projects/fitness-booking.jpg',
    imageAlt: 'Fitness Class Booking website schedule and booking cards preview',
    imageWidth: 1200,
    imageHeight: 675,
    mobileMockup: false,
    problem:
      'Allows visitors to browse available fitness classes and submit bookings saved directly to a MySQL database.',
    challenge: null,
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
    category: 'Mobile',
    status: 'In Progress',
    image: '/projects/saree-finance.jpg',
    imageAlt: 'Saree Business Finance Manager mobile app concept screen',
    imageWidth: 640,
    imageHeight: 640,
    mobileMockup: true,
    problem:
      'Designed to replace manual bookkeeping for a traditional saree business with clear collection and expense visibility.',
    challenge: null,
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
];

export const experience = [
  {
    company: 'Thiranex',
    role: 'Web Development Intern',
    mode: 'Online Internship',
    duration: null, // Add exact duration e.g. 'Month Year – Month Year'
    url: null, // Add internship/certificate/project URL when ready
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
