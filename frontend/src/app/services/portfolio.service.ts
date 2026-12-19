import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Project {
  id: string;
  title: string;
  category: 'Web Development' | 'Full-Stack' | 'UI/UX' | 'Other Projects';
  tagline: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  badge?: string;
  themeColor: string;
  mockupType: 'dashboard' | 'mobile' | 'code' | 'platform';
}

export interface SkillCategory {
  title: string;
  key: string;
  icon: string;
  description: string;
  skills: { name: string; level: string; icon?: string; highlighted?: boolean }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  technologies: string[];
  mockupTitle: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  highlights: string[];
  status: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  category: string;
}

export interface FloatingPreviewData {
  number: string;
  label: string;
  title: string;
  subtitle: string;
  tags: string[];
  badge: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5000/api';

  /** Signals whether the 1st page (Hero) entrance animation has finished */
  readonly heroAnimationDone = signal<boolean>(false);

  /** Active floating cursor-following preview card for Services & Experience rows */
  readonly floatingPreview = signal<FloatingPreviewData | null>(null);

  readonly personalInfo = {
    name: 'Samruddhi Patil',
    pronouns: 'She/Her',
    role: 'Full-Stack Developer',
    location: 'Kolhapur, Maharashtra, India',
    linkedin: 'https://www.linkedin.com/in/samruddhi-patil56',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    dribbble: 'https://dribbble.com',
    email: 'samruddhipatil.dev@gmail.com',
    availability: 'Open to Work / Available for New Project',
    mainHeadline: 'Designing digital products that are clear, usable, and conversion focused.',
    supportingText: "Designing digital products that are clear, usable, and conversion focused.",
    aboutBio: "I'm a passionate Full-Stack Developer and Computer Science Engineering student pursuing my B.Tech, graduating in 2027 from D. Y. Patil Agriculture & Technical University. I enjoy designing and building responsive, scalable, and user-friendly digital products. I am interested in connecting with designers, developers, mentors, and technology professionals, and I look forward to contributing to meaningful software projects.",
    photoUrl: '/samruddhi-portrait.png'
  };

  // Projects - editable placeholders with realistic developer portfolios
  readonly projects = signal<Project[]>([
    {
      id: 'smart-inventory',
      title: 'Smart Inventory & Stock Management Hub',
      category: 'Full-Stack',
      tagline: 'Automated warehouse tracking, live batch auditing & stock alerts',
      description: 'A production-grade full-stack enterprise web application engineered for real-time inventory tracking, SKU auditing, stock movement logs, and analytical dashboard visualization.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'CSS3'],
      features: ['Real-time stock level monitoring & reorder thresholds', 'Multi-user role-based authentication & auditing logs', 'Exportable PDF & Excel inventory reports', 'Responsive UI with instant search & filter indexing'],
      githubUrl: 'https://github.com/samruddhipatil/smart-inventory-system',
      liveUrl: '#',
      badge: 'FEATURED',
      themeColor: '#0a0a0c',
      mockupType: 'dashboard'
    },
    {
      id: 'leave-management',
      title: 'Modern HR Leave Management Platform',
      category: 'Web Development',
      tagline: 'Streamlined employee leave workflow with automated calendar sync',
      description: 'An interactive full-stack HR platform that simplifies leave requests, multi-tier approvals, department calendars, and holiday schedules with clean editorial UI.',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'SQL Server', 'Tailwind CSS'],
      features: ['Interactive calendar with real-time department leave clash detection', 'One-click manager approval/rejection workflows with email alerts', 'Comprehensive leave analytics and attendance reports', 'Mobile-first responsive architecture'],
      githubUrl: 'https://github.com/samruddhipatil/leave-management-system',
      liveUrl: '#',
      badge: 'REAL PROJECT',
      themeColor: '#1e293b',
      mockupType: 'platform'
    },
    {
      id: 'iot-industrial-monitor',
      title: 'IoT Industrial Telemetry & Sensor Monitor',
      category: 'Other Projects',
      tagline: 'Embedded telemetry dashboard with microcontroller sensor integration',
      description: 'An end-to-end IoT monitoring solution bridging hardware sensor data with a modern responsive web dashboard. Visualizes temperature, pressure, and PLC telemetry with anomaly detection.',
      technologies: ['IoT', 'Embedded Systems', 'PLC', 'C++', 'Node.js', 'WebSockets', 'HTML5'],
      features: ['Real-time sensor telemetry streaming over WebSocket connections', 'Threshold alarms and automated fault detection triggers', 'Embedded controller communication protocol handling', 'Time-series telemetry charts with historic logging'],
      githubUrl: 'https://github.com/samruddhipatil/iot-telemetry-monitoring',
      liveUrl: '#',
      badge: 'EMBEDDED IoT',
      themeColor: '#0f172a',
      mockupType: 'dashboard'
    },
    {
      id: 'luxury-storefront',
      title: 'Minimalist Editorial Digital Storefront',
      category: 'UI/UX',
      tagline: 'High-conversion aesthetic e-commerce with micro-interactions',
      description: 'A bespoke creative digital shopping experience inspired by international luxury brands. Features fluid page transitions, oversized typography, dynamic cart drawers, and frictionless checkout flow.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Framer Motion', 'UI/UX Design'],
      features: ['Fluid page transitions and editorial product presentations', 'Responsive slide-over cart drawer with instant quantity calculations', 'Dynamic theme adaptation and accessible keyboard navigation', 'Lighthouse 98+ performance score with lazy asset loading'],
      githubUrl: 'https://github.com/samruddhipatil/editorial-storefront',
      liveUrl: '#',
      badge: 'UI/UX EXPLORATION',
      themeColor: '#18181b',
      mockupType: 'mobile'
    }
  ]);

  // Technical Expertise
  readonly skillCategories = signal<SkillCategory[]>([
    {
      title: 'Programming Languages',
      key: 'languages',
      icon: 'code',
      description: 'Core languages utilized for software logic, algorithms, and systems engineering.',
      skills: [
        { name: 'C', level: 'Foundational' },
        { name: 'C++', level: 'Advanced' },
        { name: 'C#', level: 'Intermediate' },
        { name: 'Java', level: 'Proficient' },
        { name: 'Python', level: 'Proficient' },
        { name: 'JavaScript', level: 'Expert', highlighted: true }
      ]
    },
    {
      title: 'Frontend Development',
      key: 'frontend',
      icon: 'layout',
      description: 'Modern component-driven web frameworks creating responsive, accessible user interfaces.',
      skills: [
        { name: 'HTML5', level: 'Semantic Standards' },
        { name: 'CSS3', level: 'Modern Layouts & Flex/Grid' },
        { name: 'React.js', level: 'SPA & Hooks Architecture', highlighted: true },
        { name: 'Angular', level: 'Standalone Components & Signals', highlighted: true }
      ]
    },
    {
      title: 'Backend Development',
      key: 'backend',
      icon: 'server',
      description: 'Scalable server runtimes, RESTful APIs, and business logic execution.',
      skills: [
        { name: 'Node.js', level: 'Event-driven Runtime', highlighted: true },
        { name: 'Express.js', level: 'REST APIs & Middleware', highlighted: true },
        { name: 'ASP.NET', level: 'Enterprise Services' }
      ]
    },
    {
      title: 'Databases',
      key: 'databases',
      icon: 'database',
      description: 'Relational and NoSQL persistent storage engines with schema design and query optimization.',
      skills: [
        { name: 'MongoDB', level: 'Document Store & Aggregation', highlighted: true },
        { name: 'SQL', level: 'Relational Queries & Joins' },
        { name: 'SQL Server', level: 'Enterprise RDBMS' }
      ]
    },
    {
      title: 'Tools & Technologies',
      key: 'tools',
      icon: 'terminal',
      description: 'Developer tooling, version management, containerization, and modern development stacks.',
      skills: [
        { name: 'Git', level: 'Distributed Version Control' },
        { name: 'GitHub', level: 'Collaboration & CI/CD' },
        { name: 'Docker', level: 'Containerization Basics' },
        { name: 'MERN Stack', level: 'Full-Stack Architecture', highlighted: true }
      ]
    },
    {
      title: 'Core Technologies',
      key: 'core',
      icon: 'cpu',
      description: 'Cross-disciplinary engineering spanning embedded systems, industrial hardware, and hardware-software communication.',
      skills: [
        { name: 'Web Development', level: 'Full Lifecycle', highlighted: true },
        { name: 'PLC', level: 'Programmable Logic Controllers' },
        { name: 'Internet of Things (IoT)', level: 'Sensor & Gateway Protocols', highlighted: true },
        { name: 'Embedded Systems', level: 'Microcontroller Programming' },
        { name: 'Electronic Circuit Design', level: 'Schematics & Prototyping' },
        { name: 'Communication', level: 'Technical & Collaborative' }
      ]
    }
  ]);

  // Services Accordion
  readonly services = signal<ServiceItem[]>([
    {
      id: 'srv-1',
      number: '01',
      title: 'Full-Stack Web Development',
      shortDesc: 'End-to-end web architectures bridging responsive frontends with robust backend APIs.',
      fullDesc: 'Architecting complete web systems from ground up using MERN stack, Angular, and Node.js. Delivering clean API endpoints, secure data persistence, and interactive user interfaces.',
      deliverables: ['Custom Web Applications', 'API Integration & Middleware', 'Authentication & Security Rules', 'Deployment & CI/CD'],
      technologies: ['React.js', 'Angular', 'Node.js', 'Express.js', 'MongoDB'],
      mockupTitle: 'Full-Stack Architecture'
    },
    {
      id: 'srv-2',
      number: '02',
      title: 'Frontend Development',
      shortDesc: 'Pixel-perfect, high-performance interfaces with modern animations and state management.',
      fullDesc: 'Crafting responsive, accessible, and blazing fast frontend user interfaces. Specializing in component design systems, micro-interactions, and reactive state management.',
      deliverables: ['Component Design Systems', 'Single Page Applications (SPAs)', 'Performance Optimization', 'A11y Web Accessibility'],
      technologies: ['Angular', 'React.js', 'TypeScript', 'CSS3', 'HTML5'],
      mockupTitle: 'Interactive UI Architecture'
    },
    {
      id: 'srv-3',
      number: '03',
      title: 'Backend Development',
      shortDesc: 'Scalable RESTful microservices, database schemas, and business logic processing.',
      fullDesc: 'Building resilient backend services with Node.js, Express, and ASP.NET. Emphasizing clean separation of concerns, structured error handling, and high-throughput data processing.',
      deliverables: ['RESTful API Design', 'Data Validation & Sanitization', 'Third-Party Webhooks & Integrations', 'Server Logging & Monitoring'],
      technologies: ['Node.js', 'Express.js', 'ASP.NET', 'REST APIs'],
      mockupTitle: 'Server & API Pipeline'
    },
    {
      id: 'srv-4',
      number: '04',
      title: 'Responsive Website Development',
      shortDesc: 'Seamless multi-device experiences tailored for desktop, tablet, and mobile displays.',
      fullDesc: 'Engineering websites that look striking and perform flawlessly across all screen dimensions. Utilizing fluid layouts, container queries, and optimized media assets.',
      deliverables: ['Mobile-First Responsive Layouts', 'Cross-Browser Compatibility', 'High Core Web Vitals (CWV)', 'Fast Asset Loading'],
      technologies: ['CSS Flexbox & Grid', 'Responsive Media', 'Modern HTML5'],
      mockupTitle: 'Multi-Screen Responsive Layout'
    },
    {
      id: 'srv-5',
      number: '05',
      title: 'Database Integration',
      shortDesc: 'Structured relational and NoSQL database modeling with high-integrity indexing.',
      fullDesc: 'Designing efficient database architectures in MongoDB, SQL, and SQL Server. Implementing indexing strategies, relational schema constraints, and data security.',
      deliverables: ['Database Schema Architecture', 'Query Optimization & Indexing', 'Data Migration & Backup Logic', 'ORM & ODM Integration'],
      technologies: ['MongoDB', 'SQL', 'SQL Server', 'Mongoose'],
      mockupTitle: 'Database & Data Models'
    },
    {
      id: 'srv-6',
      number: '06',
      title: 'UI/UX Implementation',
      shortDesc: 'Translating design concepts and wireframes into smooth, intuitive living web code.',
      fullDesc: 'Bridging the gap between design theory and technical reality. Transforming design files into interactive web experiences with attention to typographic scale, whitespace, and micro-interactions.',
      deliverables: ['Design-to-Code Implementation', 'Micro-interactions & Smooth Transitions', 'Consistent Design Tokens', 'User Feedback States'],
      technologies: ['Figma to HTML/CSS', 'UI/UX Best Practices', 'CSS Transitions'],
      mockupTitle: 'Design Token System'
    },
    {
      id: 'srv-7',
      number: '07',
      title: 'IoT & Embedded Systems',
      shortDesc: 'Interfacing microcontrollers, sensors, and PLCs with connected digital dashboards.',
      fullDesc: 'Leveraging foundational electronics and telecommunications expertise to connect hardware devices to modern web platforms. Handling sensor data acquisition, PLC logic, and telemetry monitoring.',
      deliverables: ['Sensor Data Telemetry', 'Microcontroller Interfacing', 'PLC Logic Monitoring', 'Hardware-to-Cloud Protocols'],
      technologies: ['IoT Protocols', 'Embedded Systems', 'PLC', 'C++', 'Circuit Design'],
      mockupTitle: 'Hardware & Sensor Telemetry'
    }
  ]);

  // Experience
  readonly experiences = signal<ExperienceItem[]>([
    {
      id: 'exp-1',
      company: 'Compserv Consultants Pvt. Ltd.',
      role: 'Full-Stack Developer',
      type: 'Internship',
      period: 'Recent Internship',
      location: 'Maharashtra, India',
      description: 'Contributed as a Full-Stack Developer intern, building responsive web interfaces, crafting server-side endpoints, and integrating database structures for client business applications.',
      highlights: [
        'Developed modular web application components with clean separation of concerns',
        'Implemented backend API endpoints and handled data serialization',
        'Participated in code reviews and agile development sprint cycles',
        'Optimized frontend render performance and mobile responsiveness'
      ],
      tags: ['Full-Stack Development', 'Web Applications', 'API Integration', 'Database Management']
    },
    {
      id: 'exp-2',
      company: 'IoT & Embedded Systems',
      role: 'IoT and Embedded Systems Intern',
      type: 'Internship',
      period: 'Internship Program',
      location: 'Kolhapur, Maharashtra, India',
      description: 'Worked hands-on with microcontrollers, PLC equipment, and sensor networks to collect and process telemetry data, connecting embedded hardware with digital monitoring systems.',
      highlights: [
        'Programmed embedded controllers for sensor telemetry acquisition and monitoring',
        'Interfaced hardware logic with software protocols and communication buses',
        'Assisted in electronic circuit design, troubleshooting, and testing',
        'Conducted sensor calibration and data integrity validation'
      ],
      tags: ['IoT', 'Embedded Systems', 'PLC', 'Circuit Design', 'Microcontrollers']
    }
  ]);

  // Education
  readonly education = signal<EducationItem[]>([
    {
      id: 'edu-1',
      institution: 'D. Y. Patil Agriculture & Technical University',
      degree: "Bachelor's Degree",
      field: 'Computer Engineering',
      duration: 'August 2024 – August 2027',
      location: 'Kolhapur, Maharashtra, India',
      highlights: [
        'Pursuing B.Tech in Computer Engineering (Graduation Class of 2027)',
        'Active member of the University Coding Club',
        'Focusing on Data Structures, Algorithms, Full-Stack Web Architecture, and Scalable Systems',
        'Participated in Smart India Hackathon (SIH) 2026'
      ],
      status: 'In Progress (Expected 2027)'
    },
    {
      id: 'edu-2',
      institution: 'Government Polytechnic Kolhapur',
      degree: 'Diploma',
      field: 'Electronics and Telecommunications',
      duration: 'August 2021 – April 2024',
      location: 'Kolhapur, Maharashtra, India',
      highlights: [
        'Completed comprehensive 3-year Diploma with strong technical grounding',
        'Specialized in Microcontrollers, Digital Electronics, and Embedded Systems',
        'Hands-on experience in PLC systems and electronic circuit design',
        'Successfully graduated with high academic distinction'
      ],
      status: 'Completed (2024)'
    }
  ]);

  // Achievements
  readonly achievements = signal<AchievementItem[]>([
    {
      id: 'ach-1',
      title: 'Smart India Hackathon (SIH) 2026',
      subtitle: 'Participant & Problem Solver',
      date: '2026',
      description: 'Participated in the prestigious nationwide innovation hackathon, collaborating on technological problem-solving for real-world digital challenges.',
      category: 'Hackathon'
    },
    {
      id: 'ach-2',
      title: 'Member of the Coding Club',
      subtitle: 'D. Y. Patil Agriculture & Technical University',
      date: '2024 – Present',
      description: 'Actively participating in coding contests, peer programming workshops, technology discussions, and open-source project development.',
      category: 'Community Leadership'
    }
  ]);

  // Languages
  readonly languages = signal([
    { name: 'English', proficiency: 'Professional Working Proficiency', flag: 'EN' },
    { name: 'Hindi', proficiency: 'Fluent Working Proficiency', flag: 'HI' },
    { name: 'Marathi', proficiency: 'Native / Bilingual Proficiency', flag: 'MR' }
  ]);

  // Contact Form Submission
  submitContact(formData: { name: string; email: string; subject?: string; service?: string; message: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/contact`, formData);
  }
}
