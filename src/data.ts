import { Zap, Cpu, Code, Database, Award, BookOpen, FileCheck, Mail, Phone, Linkedin, Github } from 'lucide-react';

export const personalInfo = {
  name: "Mulugu Racharla Harshita",
  title: "EEE Student | Power Systems | Machine Learning for Smart Grids",
  location: "Hyderabad, Telangana, India",
  email: "muluguharshitha2005@gmail.com",
  linkedin: "linkedin.com/in/harshitha-m-459773249",
  github: "github.com/muluguharshitha2005",
  bio: "Electrical and Electronics Engineering undergraduate passionate about power systems, power electronics, and intelligent energy systems. Experienced in applying machine learning techniques to engineering problems and developing smart grid solutions.",
  about: "I am an Electrical and Electronics Engineering student with a strong focus on the intersection of traditional power systems and modern artificial intelligence. My goal is to contribute to the development of intelligent energy infrastructure and advanced power electronics. I am particularly interested in research and development roles, with a long-term aspiration to work in organizations like DRDO, focusing on innovative energy solutions for national infrastructure."
};

export const skills = [
  {
    category: "Core Engineering",
    icon: Zap,
    items: ["Power Systems", "Power Electronics & Drives", "Control Systems", "Circuit Analysis"]
  },
  {
    category: "Programming & AI",
    icon: Code,
    items: ["Python", "Machine Learning", "Multi-Agent Reinforcement Learning", "Computer Vision"]
  },
  {
    category: "Tools & Hardware",
    icon: Cpu,
    items: ["Arduino", "Embedded Systems", "MATLAB (Simulink)", "Data Analysis"]
  }
];

export const projects = [
  {
    id: 1,
    title: "AI-based Self-Healing Smart Grid",
    description: "Designed a smart grid system using multi-agent reinforcement learning capable of detecting faults and autonomously restoring power to improve grid reliability.",
    tech: ["Python", "MARL", "Power Systems", "Smart Grid"],
    category: "AI & Energy"
  },
  {
    id: 2,
    title: "EV Saksham – Mini Electric Vehicle",
    description: "Designed and developed a prototype electric vehicle focusing on motor control, battery integration, and efficient power delivery.",
    tech: ["Motor Control", "Battery Management", "Power Electronics"],
    category: "EV Tech"
  },
  {
    id: 3,
    title: "Condition-Based Maintenance System",
    description: "Built a predictive maintenance platform using computer vision for defect detection and an AI chatbot to assist engineers with troubleshooting.",
    tech: ["Computer Vision", "NLP", "Predictive Analytics"],
    category: "AI & Maintenance"
  },
  {
    id: 4,
    title: "Arduino Home Automation System",
    description: "Developed a Bluetooth-controlled home automation system using Arduino and relay modules.",
    tech: ["Arduino", "Bluetooth", "Embedded Systems"],
    category: "Embedded"
  }
];

export const achievements = [
  {
    title: "1st Place – Powerthon Hackathon",
    organization: "Smart Powerthon 2026 at Anurag University",
    description: "Focused on innovation in power systems and smart grid technology. Recognized for developing a novel approach to grid stability.",
    icon: Award
  }
];

export const research = [
  {
    title: "Corporate Culture and Career Opportunities",
    type: "Survey-based Research",
    description: "Interacted with professionals from Deloitte to understand corporate culture and employee growth patterns.",
    icon: BookOpen
  },
  {
    title: "International Conference Presentation",
    type: "Conference Paper",
    description: "Presented a research paper at an international conference held at CBIT.",
    icon: FileCheck
  }
];

export const internships = [
  {
    organization: "BHEL (Bharat Heavy Electricals Limited)",
    role: "Summer Intern",
    field: "Electrical Engineering / Power Systems",
    duration: "June 2025 - July 2025",
    description: "Completed a summer internship at Bharat Heavy Electricals Limited (BHEL) where I gained exposure to large-scale power equipment, electrical systems, and industrial engineering practices. Learned about power generation systems, electrical machinery, and real-world applications of power engineering concepts.",
    skills: ["Power Generation", "Electrical Machinery", "Industrial Engineering", "Power Systems"],
    logo: "https://picsum.photos/seed/bhel/200/200"
  }
];

export const certifications = [
  {
    title: "Introduction to Artificial Intelligence",
    platform: "Infosys Springboard",
    description: "Completed a certification course on the fundamentals of Artificial Intelligence including machine learning basics, AI applications, and intelligent systems.",
    logo: "https://picsum.photos/seed/infosys/200/200"
  }
];
