/**
 * Single source of truth for all portfolio content.
 * Both the website (React) and the PDF generator (scripts/build-pdf.mjs) read this file.
 * Edit text, links and project statuses here — nothing else needs to change.
 */

export const profile = {
  name: 'Eric',
  wordmark: 'Eric|',
  title: 'Computer Science Education | Aspiring Software Developer',
  tagline: 'Building Digital Solutions. Empowering Learners. Creating Meaningful Impact.',
  intro:
    'I am passionate about technology, software development, education, and innovation. I enjoy transforming ideas into practical solutions and using knowledge to create meaningful impact.',
  location: 'Rwanda',
  institution: 'University of Rwanda, College of Education, Rukara Campus',
  email: 'ericniring@gmail.com',
  site: '', // e.g. 'https://eric.dev' — used for SEO canonical URL when set
};

/**
 * Contact & social links.
 * Leave `href` empty until the account exists — the site then shows the item as
 * "Coming soon" (not clickable) instead of a link that goes nowhere.
 */
export const socials = [
  { id: 'email', label: 'Email', value: 'ericniring@gmail.com', href: 'mailto:ericniring@gmail.com' },
  { id: 'linkedin', label: 'LinkedIn', value: '', href: '' },
  { id: 'github', label: 'GitHub', value: '', href: '' },
  { id: 'phone', label: 'Telephone', value: '0794707599', href: 'tel:+250794707599' },
  { id: 'website', label: 'Website', value: '', href: '' },
];

export const identity = [
  'Computer Science Education',
  'Software Development',
  'Technology and Innovation',
  'Teaching and Learning',
  'Digital Skills Development',
  'Community Engagement',
  'Leadership and Collaboration',
];

export const highlights = [
  { icon: 'graduation', title: 'Computer Science Education', text: 'Academic learning and technical development.' },
  { icon: 'code', title: 'Software Development', text: 'Building and exploring practical digital solutions.' },
  { icon: 'book', title: 'Educational Engagement', text: 'Supporting foundational learning and knowledge sharing.' },
  { icon: 'lightbulb', title: 'Innovation and Leadership', text: 'Participating in collaborative technology and community initiatives.' },
];

export const about = [
  'I am Eric, a Computer Science Education student at the University of Rwanda, College of Education.',
  'I have a strong interest in software development, computer science, educational technology, and digital innovation.',
  'I enjoy learning new technologies, developing practical solutions, and sharing knowledge with others.',
  'My academic journey combines technical learning with educational studies, helping me understand how technology can improve learning and address real-world challenges.',
];
export const aboutBelief = "I believe that technology becomes more meaningful when it improves people's lives.";

export const education = {
  university: 'University of Rwanda',
  college: 'College of Education – Rukara Campus',
  programme: 'Computer Science Education (CSE)',
  status: 'Current student',
  areas: [
    'Programming and Software Engineering',
    'Database Management Systems',
    'Computer Networks',
    'Information and Network Security',
    'Mathematics',
    'Educational Technology',
    'Teaching and Learning Methodologies',
  ],
};

export const skills = {
  languages: ['C++', 'Python', 'Java', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  areas: [
    { icon: 'database', name: 'Database Management' },
    { icon: 'globe', name: 'Web Development' },
    { icon: 'network', name: 'Computer Networking' },
    { icon: 'shield', name: 'Information Security' },
    { icon: 'file', name: 'Microsoft Office' },
    { icon: 'graduation', name: 'Educational Technology' },
    { icon: 'monitor', name: 'Digital Literacy' },
  ],
  note: 'Technologies and areas I have studied and am actively developing my skills in.',
};

/**
 * Project status values: 'completed' | 'prototype' | 'proposed' | 'ongoing'
 * Statuses below are conservative defaults — update them to match reality.
 * Add `github` / `demo` URLs only when they actually exist.
 */
export const statusLabels = {
  completed: 'Completed',
  prototype: 'Prototype',
  proposed: 'Proposed solution',
  ongoing: 'Ongoing initiative',
};

export const projects = [
  {
    id: 'modulehub',
    name: 'ModuleHub',
    subtitle: 'Academic resources and module management',
    kind: 'Software project',
    status: 'completed',
    mockup: 'modulehub',
    description:
      'An academic resource platform where lecturers manage modules and learning materials, and students browse and download resources.',
    problem:
      'Students need a reliable way to find learning materials for their modules, while lecturers need a central place to share resources and academic updates.',
    solution:
      'A role-based platform for lecturers to manage modules and learning materials, and for students to discover and download resources.',
    features: [
      'Role-based access for lecturers and students',
      'Module and learning-material management',
      'Browse and download resources',
      'Announcements and notifications',
      'Search and filtering',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle'],
    github: '',
    demo: 'https://modulehub-topaz.vercel.app/',
  },
  {
    id: 'campus-meals',
    name: 'Campus Meals',
    subtitle: 'Campus meal plans and dining access',
    kind: 'Software project',
    status: 'prototype',
    mockup: 'campusmeals',
    description:
      'A web-based campus meal service where students can register for a meal plan and sign in with their dining-office email.',
    problem:
      'Students need a straightforward way to register for and access campus meal plans.',
    solution:
      'A web app with student registration and sign-in for the campus dining service.',
    features: [
      'Student meal-plan registration',
      'Student sign-in',
      'Dining-office email access',
    ],
    featuresLabel: 'Available features',
    tech: ['Web application'],
    techLabel: 'Platform',
    github: '',
    demo: 'https://campus-meals.onrender.com/login',
  },
  {
    id: 'smartapp',
    name: 'SmartApp',
    subtitle: 'Academic Marks Management System',
    kind: 'Software project',
    status: 'prototype',
    mockup: 'smartapp',
    description:
      'A digital academic management platform concept designed to simplify academic records and results management.',
    problem:
      'Academic marks and results are often recorded and shared manually, which makes them slow to compile, hard to keep consistent, and difficult for students to access.',
    solution:
      'A web platform where administrators, teachers and students each have their own role-based space to manage courses, record marks and view results from one shared database.',
    features: [
      'Student, teacher and administrator roles',
      'Role-based access',
      'Student registration and authentication',
      'Academic marks management',
      'Student results viewing',
      'Course and department management',
      'Database integration',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Python / Flask', 'SQLite'],
    github: '',
    demo: 'https://smartapp-five.vercel.app/start.html',
  },
  {
    id: 'saved',
    name: 'SAVED',
    subtitle: 'Student Savings and Loan Management Initiative',
    kind: 'Software project',
    status: 'prototype',
    mockup: 'saved',
    description: 'A digital management solution supporting student savings groups.',
    problem:
      'Student savings groups often track contributions and loans on paper, making balances hard to verify and records easy to lose.',
    solution:
      'A lightweight system built on Google Sheets and Apps Script that records members, savings and loans, and turns them into dashboards, receipts and reports.',
    features: [
      'Member registration',
      'Savings tracking',
      'Loan management',
      'Financial dashboards',
      'Transaction history',
      'Digital receipts',
      'Reports and filtering',
    ],
    tech: ['Google Sheets', 'Google Apps Script', 'HTML', 'CSS', 'JavaScript'],
    github: '',
    demo: 'https://saved-group-production.vercel.app/#/login',
  },
  {
    id: 'llec',
    name: 'Little Learners English Club',
    subtitle: 'LLEC — Foundational English learning',
    kind: 'Community initiative',
    status: 'ongoing',
    mockup: 'llec',
    description:
      'A community-based educational initiative supporting foundational English learning for primary school learners in P1–P3.',
    problem:
      'Young learners in the early primary years need extra, structured support to build confidence in reading, writing and vocabulary in English.',
    solution:
      'A club that offers guided English activities and learning materials focused on the foundations: reading, writing and vocabulary.',
    features: ['Reading', 'Writing', 'Vocabulary', 'Educational materials', 'Foundational learning support'],
    featuresLabel: 'Focus areas',
    tech: ['Community education', 'Learning materials', 'Foundational literacy'],
    techLabel: 'Approach',
    github: '',
    demo: '',
  },
  {
    id: 'c4c',
    name: 'Code C4C',
    subtitle: 'Student technology and innovation initiative',
    kind: 'Student initiative',
    status: 'ongoing',
    mockup: 'c4c',
    description: 'A student technology and innovation initiative.',
    problem:
      'Students with an interest in technology need a shared space to build skills, collaborate on real problems and offer useful ICT services.',
    solution:
      'A student-led initiative that brings members together around software development, digital skills, IT security research and technology services.',
    features: [
      'Software development',
      'Digital skills development',
      'Research and IT security',
      'ICT services',
      'Student collaboration',
      'Innovation and technology consulting',
    ],
    featuresLabel: 'Focus areas',
    tech: ['Software development', 'IT security', 'ICT services'],
    techLabel: 'Domains',
    github: '',
    demo: '',
  },
];

export const experience = [
  {
    icon: 'users',
    title: 'Teaching Assistant',
    context: 'Classroom support',
    text: 'Assisting in teaching and learning activities, supporting learners and helping lessons run smoothly.',
  },
  {
    icon: 'book',
    title: 'Foundational Learning Support',
    context: 'Reading, writing and basic mathematics',
    text: 'Supporting young learners as they build core skills in reading, writing and basic mathematics.',
  },
  {
    icon: 'monitor',
    title: 'Youth Digital Skills Development',
    context: 'Practical digital skills training',
    text: 'Organised a group of six youth volunteers to deliver practical digital skills training in the community.',
  },
  {
    icon: 'lightbulb',
    title: 'Student Innovation Activities',
    context: 'Technology and innovation',
    text: 'Taking part in student-led technology and innovation activities, including Code C4C.',
  },
  {
    icon: 'heart',
    title: 'Community Engagement',
    context: 'Education and outreach',
    text: 'Contributing to community education initiatives such as the Little Learners English Club.',
  },
];

export const values = [
  { icon: 'puzzle', name: 'Problem-solving' },
  { icon: 'users', name: 'Teamwork' },
  { icon: 'message', name: 'Communication' },
  { icon: 'flag', name: 'Leadership' },
  { icon: 'sparkles', name: 'Creativity' },
  { icon: 'check', name: 'Responsibility' },
  { icon: 'refresh', name: 'Adaptability' },
  { icon: 'trending', name: 'Continuous learning' },
];

export const vision =
  'To become a technology-driven professional and innovative educator who contributes to building a digitally empowered society through software development, education, and practical innovation.';

export const mission = [
  'Develop useful digital solutions.',
  'Promote digital literacy.',
  'Support quality education.',
  'Strengthen technical skills.',
  'Empower young people.',
  'Contribute to innovation and community development.',
];

export const contact = {
  heading: "Let's Build Something Meaningful Together.",
  text: 'I welcome opportunities to learn, collaborate, innovate, and contribute to meaningful projects.',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'vision', label: 'Vision' },
  { id: 'contact', label: 'Contact' },
];
