import type { Project, Skill, Experience, Education, NavLink, SocialLink } from './types';
import { Github, Linkedin, Twitter } from 'lucide-react';
import placeholderImagesData from './placeholder-images.json';

const placeholderImages = placeholderImagesData.placeholderImages;

export const navLinks: NavLink[] = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#recommendations', label: 'Recommendations' },
  { href: '#contact', label: 'Contact' },
];

export const socialLinks: SocialLink[] = [
  { href: 'https://github.com', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
];

export const heroData = {
  name: "Alex Doe",
  title: "Full-Stack Developer",
  statement: "I build elegant and efficient web applications. Passionate about clean code and user-centric design.",
};

export const aboutData = {
  bio: "Hello! I'm Alex, a full-stack developer with a passion for creating beautiful and functional web applications. With a background in computer science and several years of hands-on experience, I have honed my skills in both front-end and back-end development. I thrive in collaborative environments and am always eager to learn new technologies and take on challenging projects. When I'm not coding, I enjoy hiking, photography, and exploring new coffee shops.",
};

export const projects: Project[] = [
  {
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce site with product listings, a shopping cart, and a secure checkout process. Built with React, Node.js, and a PostgreSQL database.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    imageUrl: placeholderImages.find(p => p.id === 'project1')?.imageUrl ?? '',
    imageHint: placeholderImages.find(p => p.id === 'project1')?.imageHint ?? 'online store',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Task Management App',
    description: 'A Kanban-style task management application that helps users organize their work. Features drag-and-drop functionality and real-time updates using WebSockets.',
    tags: ['Vue.js', 'Firebase', 'WebSockets'],
    imageUrl: placeholderImages.find(p => p.id === 'project2')?.imageUrl ?? '',
    imageHint: placeholderImages.find(p => p.id === 'project2')?.imageHint ?? 'task board',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Portfolio Website',
    description: 'My personal portfolio website (the one you are looking at!) to showcase my projects and skills. Designed and built with Next.js and Tailwind CSS.',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    imageUrl: placeholderImages.find(p => p.id === 'project3')?.imageUrl ?? '',
    imageHint: placeholderImages.find(p => p.id === 'project3')?.imageHint ?? 'web design',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Weather App',
    description: 'A simple and clean weather application that provides current weather data and a 5-day forecast for any city. Fetches data from a third-party weather API.',
    tags: ['JavaScript', 'HTML', 'CSS', 'API'],
    imageUrl: placeholderImages.find(p => p.id === 'project4')?.imageUrl ?? '',
    imageHint: placeholderImages.find(p => p.id === 'project4')?.imageHint ?? 'weather forecast',
    githubUrl: '#',
  }
];

export const skills: Skill[] = [
  { name: 'JavaScript / TypeScript', level: 95 },
  { name: 'React / Next.js', level: 90 },
  { name: 'Node.js / Express', level: 85 },
  { name: 'Python / Django', level: 75 },
  { name: 'SQL / NoSQL Databases', level: 80 },
  { name: 'Docker / CI/CD', level: 70 },
];

export const experiences: Experience[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Tech Solutions Inc.',
    period: '2020 - Present',
    description: 'Led the development of a new microservices-based architecture, improving system scalability and performance by 30%. Mentored junior developers and conducted code reviews.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Web Innovators',
    period: '2018 - 2020',
    description: 'Developed and maintained client websites and web applications using a variety of technologies. Collaborated with designers to create responsive and user-friendly interfaces.',
  },
];

export const education: Education[] = [
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University of Technology',
    period: '2014 - 2018',
  },
];
