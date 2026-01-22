import {
    Code2,
    GraduationCap,
    Briefcase,
    Award,
    Rocket,
    Heart,
    Coffee,
    BookOpen,
    Zap,
    Database,
    Server,
    Cloud,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/project1.png";
import PROJECT_IMG_2 from "../assets/images/project2.png";
import PROJECT_IMG_3 from "../assets/images/project3.png";
import PROJECT_IMG_4 from "../assets/images/Project_img4.png";


export const SKILL_CATEGORY = [
    {
        title: "Languages",
        icon: Code2,
        description: "",
        skills: [
            // {name: "React", level: 95, color: "bg-blue-500"},
            { name: "JavaScript", level: 100, color: "bg-pink-700" },
            { name: "Python", level: 98, color: "bg-purple-600" },
            { name: "Java", level: 98, color: "bg-red-400" },
            { name: "MySQL", level: 100, color: "bg-pink-700" },
            { name: "TypeScript", level: 60, color: "bg-green-600" },
        ],
    },
    {
        title: "Web Development",
        icon: Server,
        description: "",
        skills: [
            { name: "React.JS", level: 100, color: "bg-pink-700" },
            { name: "Node JS", level: 90, color: "bg-blue-500" },
            { name: "Express JS", level: 85, color: "bg-yellow-600" },
            { name: "Tailwind CSS", level: 95, color: "bg-purple-500" },
            { name: "Django", level: 80, color: "bg-gray-500" },
        ],
    },
    {
        title: "Tools",
        icon: Rocket,
        description: "",
        skills: [
            { name: "Git", level: 98, color: "bg-green-500" },
            { name: "GitHub", level: 95, color: "bg-pink-500" },
            { name: "Postman", level: 90, color: "bg-purple-500" },
            { name: "GraphQL", level: 70, color: "bg-orange-500" },
            { name: "Rest APIs", level: 80, color: "bg-blue-500" },
        ],
    },

    {
        title: "Core Competencies",
        icon: Heart,
        description: "",
        skills: [
            { name: "OOPs", level: 98, color: "bg-red-600" },
            { name: "Data Structures and Algorithms", level: 95, color: "bg-pink-500" },
            { name: "DBMS", level: 98, color: "bg-orange-500" },
            // { name: "Rest APIs", level: , color: "bg-yellow-500" },
            { name: "System Design(LLD)", level: 50, color: "bg-gray-500" },
        ],
    },
];


export const PROJECTS = [
    {
        id: 1,
        title: "React GeniAI project",
        description:
            "AI Learning Assistant transforms static PDFs into interactive learning experiences. Upload documents and instantly generate smart summaries, flashcards, and quizzes, all tracked through a clean, intuitive dashboard. Designed to help learners study smarter, stay organized, and accelerate knowledge retention with AI-driven insights.",
        image: PROJECT_IMG_1,
        tags: ["JavaScript", "React", "Node", "MongoDB"],
        liveUrl: "https://www.linkedin.com/in/sateesh16/",
        githubUrl: "https://github.com/Sateesh21/React-GeniAI-project",
        featured: false,
        category: "Full Stack",
    },

    {
        id: 2,
        title: "E-commerce Platform",
        description:
            "A modern e-commerce platform for electronics, built with React and Node.js, featuring a clean, responsive interface that showcases products like smartphones, laptops, cameras, and audio devices. The design emphasizes seamless browsing, smart categorization, secure purchasing, and fast delivery, delivering a scalable and user-centric online shopping experience.",
        image: PROJECT_IMG_2,
        tags: ["JavaScript", "React", "Node"],
        liveUrl: "https://www.instagram.com/mr.sateesh.sd",
        githubUrl: "https://github.com/Sateesh21/E-Comm-MERN",
        featured: false,
        category: "Full Stack",
    },

    {
        id: 3,
        title: "Job Portal Application",
        description:
            "A scalable job portal platform developed using React and Node.js, focused on simplifying the recruitment lifecycle. It enables users to discover relevant opportunities through advanced search and filters, manage applications in real time, and interact with employer profiles via a clean, role-based dashboard designed for performance and usability.",
        image: PROJECT_IMG_3,
        tags: ["JavaScript", "React", "Node", "Express"],
        liveUrl: "https://www.instagram.com/mr.sateesh.sd",
        githubUrl: "https://github.com/Sateesh21/Job-Protal-Application",
        featured: false,
        category: "Full Stack",
    },
];

export const JOURNY_STEPS = [
    {
        year: "2021",
        title: "Started Coading Journey",
        company: "Self-taught",
        description: "Began learning web development with HTML, CSS and JavScript",
        icon: Code2,
        color: "bg-blue-500",
    },

    {
        year: "2021",
        title: "Started Coading Journey",
        company: "Self-taught",
        description: "Began learning web development with HTML, CSS and JavScript",
        icon: Code2,
        color: "bg-blue-500",
    },

    {
        year: "2021",
        title: "Started Coading Journey",
        company: "Self-taught",
        description: "Began learning web development with HTML, CSS and JavScript",
        icon: Code2,
        color: "bg-blue-500",
    },

    {
        year: "2021",
        title: "Started Coading Journey",
        company: "Self-taught",
        description: "Began learning web development with HTML, CSS and JavScript",
        icon: Code2,
        color: "bg-blue-500",
    },
];

export const PASSIONS = [
    {
        icon: Heart,
        title: "User Experience",
        description: "Somthing about our project."
    },

    {
        icon: Coffee,
        title: "User Experience",
        description: "Somthing about our project."
    },

    {
        icon: BookOpen,
        title: "User Experience",
        description: "Somthing about our project."
    },
];

export const SOCIAL_LINKS = [
    {
        name: "GitHub",
        icon: FiGithub,
        url: "https://github.com/Sateesh21",
        color: "hover:text-gray-400",
        bgColor: "hover:bg-gray-800"
    },

    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "https://github/com",
        color: "hover:text-gray-400",
        bgColor: "hover:bg-gray-800"
    },

    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "https://github/com",
        color: "hover:text-gray-400",
        bgColor: "hover:bg-gray-800"
    },

    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "https://github/com",
        color: "hover:text-gray-400",
        bgColor: "hover:bg-gray-800"
    },

    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "https://github/com",
        color: "hover:text-gray-400",
        bgColor: "hover:bg-gray-800"
    },

    {
        name: "LinkedIn",
        icon: FiLinkedin,
        url: "https://github/com",
        color: "hover:text-gray-400",
        bgColor: "hover:bg-gray-800"
    },

];

export const CONTACT_INFO = [
    {
        icon: MapPin,
        label: "Location",
        value: "Hyderabad, India",
    },

    {
        icon: MapPin,
        label: "Location",
        value: "Hyderabad, India",
    },

    {
        icon: MapPin,
        label: "Location",
        value: "Hyderabad, India",
    },

    {
        icon: MapPin,
        label: "Location",
        value: "Hyderabad, India",
    },

    {
        icon: MapPin,
        label: "Location",
        value: "Hyderabad, India",
    },
];
