
import React from 'react';
import { 
  BookOpen, 
  Layers, 
  Briefcase, 
  Cpu, 
  Coins, 
  Activity
} from 'lucide-react';
import { LearningPillar, ProgramStage, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'COURSES', href: '#courses' },
  { label: 'PARTNER', href: '#partner' },
  { label: 'TEAM', href: '#team' },
  { label: 'CONTACT', href: '#contact' },
];

export const TEAM_MEMBERS = [
  {
    id: 'ruthvik',
    name: 'Ruthvik Mishra',
    role: 'Founder & CEO',
    specialty: 'MINDSET_ENGINEERING',
    image: 'https://i.ibb.co/BHL1gwfC/image.jpg',
    bio: 'Visionary leader driving the reform of Indian education through innovation and technology.',
    journey: 'Started with a vision to bridge the gap between rural classrooms and global industry standards. Ruthvik has engineered the "Edunetic Mindset" framework currently used by thousands of students.',
    expertise: ['Strategic Growth', 'Pedagogical Design', 'Leadership'],
    stats: [
      { label: 'STRATEGY', value: 98 },
      { label: 'INNOVATION', value: 95 },
      { label: 'VISION', value: 100 }
    ],
    socials: {
      instagram: 'https://www.instagram.com/ruthvikunfiltered/',
      linkedin: 'https://in.linkedin.com/in/ruthvik-mishra-836a16393'
    }
  },
  {
    id: 'arnav',
    name: 'Arnav Jain',
    role: 'Co-Founder & COO',
    specialty: 'OPERATIONAL_ARCHITECTURE',
    image: 'https://i.ibb.co/NgbHmvm9/Chat-GPT-Image-Jan-10-2026-10-16-16-PM.png',
    bio: 'Operations strategist focused on scaling impactful educational frameworks across India.',
    journey: 'A master of systems, Arnav ensures the Edunetic Intelligence Layer is deployed seamlessly across diverse school infrastructures, from Tier 1 cities to rural centers.',
    expertise: ['Operations', 'Scaling Systems', 'Quality Control'],
    stats: [
      { label: 'SCALING', value: 94 },
      { label: 'SYSTEMS', value: 97 },
      { label: 'EXECUTION', value: 92 }
    ],
    socials: {
      instagram: 'https://www.instagram.com/aj.arnavjain/',
      linkedin: 'https://www.linkedin.com/in/arnav-jain-83b4b5338/' 
    }
  },
  {
    id: 'gautam',
    name: 'Gautam Miyani',
    role: 'Co-Founder & CMO',
    specialty: 'BRAND_EVANGELISM',
    image: 'https://i.ibb.co/RkxtYdP6/picofme-2.png',
    bio: 'Marketing maverick building the Edunetic brand and fostering school partnerships.',
    journey: 'Gautam is the voice of the revolution. He builds the bridge between Edunetic and the school boards, ensuring our mission of "Desh Ka Vikaas" reaches every corner of India.',
    expertise: ['Brand Growth', 'Partnerships', 'Public Relations'],
    stats: [
      { label: 'MARKETING', value: 96 },
      { label: 'OUTREACH', value: 93 },
      { label: 'GROWTH', value: 95 }
    ],
    socials: {
      instagram: 'https://www.instagram.com/foundxgautam/',
      linkedin: 'https://www.linkedin.com/posts/gautam-miyani-2b8142368_productivity-timemanagement-professionalgrowth-activity-7422149389067935744-N2s2'
    }
  }
];

export const PILLARS: (LearningPillar & { color: string })[] = [
  {
    title: 'Exclusively CBSE',
    description: 'We work strictly with CBSE schools, transforming the standard syllabus into a high-impact interactive experience without changing the curriculum.',
    icon: <BookOpen className="w-6 h-6" />,
    color: '#00FFFF' // Cyan
  },
  {
    title: 'Activity Pedagogy',
    description: 'Concepts are taught through practical activities and real-life application, moving beyond rote memorization to true mastery.',
    icon: <Layers className="w-6 h-6" />,
    color: '#A855F7' // Purple
  },
  {
    title: 'Integrated Skills',
    description: 'Soft skills, communication, and leadership are not separate classes—they are woven directly into every academic subject.',
    icon: <Activity className="w-6 h-6" />,
    color: '#EC4899' // Pink
  },
  {
    title: 'Internship Gateway',
    description: 'Direct exposure to corporate environments. We provide internship opportunities through Edunetic India partners for senior students.',
    icon: <Briefcase className="w-6 h-6" />,
    color: '#10B981' // Emerald
  },
  {
    title: 'AI & Digital Fluency',
    description: 'Students learn to leverage AI and digital tools as builders, preparing them for the rapidly evolving tech landscape of future India.',
    icon: <Cpu className="w-6 h-6" />,
    color: '#F59E0B' // Amber
  },
  {
    title: 'Financial Literacy',
    description: 'Comprehensive modules on money management, budgeting, and investments taught through gamified real-world scenarios.',
    icon: <Coins className="w-6 h-6" />,
    color: '#3B82F6' // Blue
  }
];

export const PROGRAMS: ProgramStage[] = [
  {
    title: 'Early Years (Nursery - Grade 2)',
    age: 'The Discovery Phase',
    focus: 'Zero Textbooks',
    features: [
      'Pure activity-based learning',
      'No rote memorization or exams',
      'Focus on sensory & cognitive skills',
      'Developing basic etiquette & habits',
      'Language through storytelling'
    ]
  },
  {
    title: 'Middle Years (Grade 3 - 8)',
    age: 'The Skill Foundation',
    focus: 'CBSE + Life Skills',
    features: [
      'Same syllabus, better methods',
      'Intro to AI & Financial literacy',
      'Problem-solving workshops',
      'Focus on "How to think", not "What"',
      'Regular skill-based assessments'
    ]
  },
  {
    title: 'Senior Years (Grade 9 - 12)',
    age: 'The Career Launchpad',
    focus: 'Professional Excellence',
    features: [
      'Deep career mentorship',
      'Industry internship programs',
      'Advanced leadership & decision making',
      'Preparation for college & jobs',
      'Edunetic Certification for students'
    ]
  }
];

export const IMPACT_STATS = [
  { label: 'CBSE Schools Partnered', value: '50+' },
  { label: 'Future-Ready Students', value: '10,000+' },
  { label: 'Rural Centers Impacted', value: '25+' },
  { label: 'Skill Modules Taught', value: '100+' },
];

export const FUTURE_COURSES = [
  { title: "Quantum Computing", tagline: "The future of logic and computation", status: "Coming Soon" },
  { title: "Vedic Science 2.0", tagline: "Ancestral wisdom, modern framework", status: "Planned" },
  { title: "Neuro-Marketing", tagline: "Understanding human behavior", status: "In Development" },
  { title: "Space Tech 101", tagline: "Engineering for the final frontier", status: "Planned" }
];

export const TESTIMONIALS = [
  { id: '1', name: "Aarav Patel", role: "Grade 10 Student", content: "Edunetic's activity pedagogy made Physics feel like a game instead of a chore.", avatar: "https://i.pravatar.cc/150?u=aarav" },
  { id: '2', name: "Sanya Malhotra", role: "Parent", content: "I see a visible difference in my daughter's confidence and financial awareness.", avatar: "https://i.pravatar.cc/150?u=sanya" },
  { id: '3', name: "Dr. Ramesh Verma", role: "School Principal", content: "The AI Copilot has revolutionized how our teachers track student progress.", avatar: "https://i.pravatar.cc/150?u=ramesh" }
];

export const FAQS = [
  { question: "Is Edunetic India a school?", answer: "No, we are an innovation partner that works with existing CBSE schools to upgrade their methodology." },
  { question: "How do I enroll in the waitlist?", answer: "You can visit the COURSES section and reserve your spot in the upcoming skill revolution modules." },
  { question: "What is the Edunetic Intelligence Layer?", answer: "It is our proprietary digital framework that integrates AI tracking and life-skills into the standard syllabus." }
];
