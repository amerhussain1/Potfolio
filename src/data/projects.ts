// Single source of truth for every project shown on the site.
// The Portfolio grid and the Project Detail page both read from here,
// so a project can never appear in one place and be missing in the other.

import nutrifit1 from "@/assets/projects/nutrifit-1.svg";
import nutrifit2 from "@/assets/projects/nutrifit-2.svg";
import skillswap1 from "@/assets/projects/skillswap-1.svg";
import skillswap2 from "@/assets/projects/skillswap-2.svg";
import drop4life1 from "@/assets/projects/drop4life-1.svg";
import drop4life2 from "@/assets/projects/drop4life-2.svg";
import studymate1 from "@/assets/projects/studymate-1.svg";
import studymate2 from "@/assets/projects/studymate-2.svg";
import loyaltyHub1 from "@/assets/projects/loyalty-hub-1.svg";
import loyaltyHub2 from "@/assets/projects/loyalty-hub-2.svg";
import railway1 from "@/assets/projects/railway-1.svg";
import railway2 from "@/assets/projects/railway-2.svg";
import portfolioSite1 from "@/assets/projects/portfolio-site-1.svg";
import portfolioSite2 from "@/assets/projects/portfolio-site-2.svg";
import ticsLogo1 from "@/assets/projects/tics-logo-1.svg";
import ticsLogo2 from "@/assets/projects/tics-logo-2.svg";
import uniskin1 from "@/assets/projects/uniskin-1.svg";
import uniskin2 from "@/assets/projects/uniskin-2.svg";

import cardSaverImg from "@/assets/projects/card-saver-1.jpg";
import calculatorImg from "@/assets/projects/calculator-1.jpg";
import autofixiaImg1 from "@/assets/projects/autofixia-1.png";
import autofixiaImg2 from "@/assets/projects/autofixia-2.png";
import tinyTube1 from "@/assets/projects/tiny-tube-1.jpg";
import tinyTube2 from "@/assets/projects/tiny-tube-2.jpg";
import tinyTube3 from "@/assets/projects/tiny-tube-3.jpg";
import tinyTube4 from "@/assets/projects/tiny-tube-4.jpg";
import uag1 from "@/assets/projects/uag-1.png";
import uag2 from "@/assets/projects/uag-2.png";
import uag3 from "@/assets/projects/uag-3.png";
import uag4 from "@/assets/projects/uag-4.png";
import uag5 from "@/assets/projects/uag-5.png";
import uag6 from "@/assets/projects/uag-6.png";
import uag7 from "@/assets/projects/uag-7.png";
import school1 from "@/assets/projects/school-app1.png";
import school2 from "@/assets/projects/school-app2.png";
import school3 from "@/assets/projects/school-app3.png";
import school4 from "@/assets/projects/school-app4.png";
import school5 from "@/assets/projects/school-app5.png";
import school6 from "@/assets/projects/school-app6.png";
import school7 from "@/assets/projects/school-app7.png";
import school8 from "@/assets/projects/school-app8.png";
import school9 from "@/assets/projects/school-app9.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  tech: string[];
  features: string[];
  images: string[];
  duration: string;
  role: string;
  category: "Mobile App" | "Web App" | "Desktop / Console" | "Design" | "Open Source";
  /** Public GitHub repository, when there is one. */
  github?: string;
}

export const projects: Project[] = [
  {
    id: "nutrifit",
    title: "NutriFit",
    description:
      "Budget-aware 7-day diet planner for Pakistan — healthy Pakistani meals that fit a weekly budget. My final-year project.",
    fullDescription:
      "NutriFit builds an affordable 7-day meal plan from a local Pakistani food catalogue with weekly market prices. Users enter a weekly budget, get a full plan with calories and protein, swap any meal, and see a grocery list with the estimated total before they shop. Gemini AI helps with meal suggestions behind a secure server function, and the app still works in a local demo mode with no backend configured.",
    tech: ["React Native", "TypeScript", "Supabase", "PostgreSQL + RLS", "Gemini AI", "Redux Toolkit"],
    features: [
      "7-day budget meal plan with a minimum-budget check",
      "Pakistani dishes with ingredient-level grocery list and total",
      "Weekly market prices with last-week fallback",
      "Meal swap with server-checked alternatives",
      "Google Sign-In and an admin price dashboard",
      "Meal, water and weight logging",
    ],
    images: [nutrifit1, nutrifit2],
    duration: "Ongoing (FYP 2026)",
    role: "FYP Team Developer",
    category: "Mobile App",
    github: "https://github.com/amerhussain1/NutriFit",
  },
  {
    id: "skillswap",
    title: "SkillSwap",
    description:
      "AI-powered skill exchange — teach what you know, learn what you want, and connect with matched partners.",
    fullDescription:
      "SkillSwap matches people who want to teach a skill with people who want to learn it, using AI-assisted ranking. Users send connection requests, contact details and WhatsApp are revealed only after acceptance, and both sides must confirm completion before ratings open. Built as a collaboration on a final-year project.",
    tech: ["React Native", "TypeScript", "Supabase", "Gemini AI", "React Navigation", "TanStack Query"],
    features: [
      "AI-assisted skill matching and recommendations",
      "Connection requests with accept / reject",
      "Contact and WhatsApp revealed only after acceptance",
      "Both users confirm completion before reviews open",
      "User dashboard and in-app notifications",
      "Supabase Auth, Postgres, RLS and Realtime",
    ],
    images: [skillswap1, skillswap2],
    duration: "Ongoing (2026)",
    role: "App Developer (collaboration)",
    category: "Mobile App",
    github: "https://github.com/amerhussain1/SkillSwap",
  },
  {
    id: "drop4life",
    title: "Drop4Life",
    description:
      "Blood donor discovery app — search by blood group and find available donors near you, safely and privately.",
    fullDescription:
      "Drop4Life helps people find nearby blood donors by blood group and distance, with privacy first: donor cards never show exact coordinates or phone numbers, and a phone number is shared only after the donor accepts a request and consents. Search expands step by step from 5 km to 50 km so urgent requests still find help. Built as a collaboration on a final-year project.",
    tech: ["React Native", "TypeScript", "Supabase", "PostGIS", "Google Sign-In", "Gemini AI"],
    features: [
      "Donor search by blood group, city and radius",
      "Compatible groups shown exact-first, with exact-only option",
      "Blood requests with accept / decline",
      "Consent-controlled phone reveal and calling",
      "Location freshness and city-only privacy",
      "Row Level Security on all user data",
    ],
    images: [drop4life1, drop4life2],
    duration: "Ongoing (2026)",
    role: "App Developer (collaboration)",
    category: "Mobile App",
    github: "https://github.com/amerhussain1/Drop4Life",
  },
  {
    id: "studymate",
    title: "StudyMate",
    description:
      "AI smart study planner for university students — personal plans, exam countdowns and adaptive rescheduling.",
    fullDescription:
      "StudyMate makes a personal study plan for midterm and final exams from a student's courses, syllabus progress and days left. When a planned session is missed, the adaptive scheduler redistributes those minutes into future free slots before the exam. It also recommends YouTube lectures and includes a Pomodoro focus timer, streaks and XP.",
    tech: ["React Native CLI", "TypeScript", "Supabase", "Google Sign-In", "YouTube API", "AsyncStorage"],
    features: [
      "Personalised AI study plans by course and exam date",
      "Adaptive rescheduling when sessions are missed",
      "Syllabus progress tracking and exam countdown",
      "YouTube lecture recommendations",
      "Pomodoro focus timer with streaks and XP",
      "Offline fallback with local storage",
    ],
    images: [studymate1, studymate2],
    duration: "Completed (2026)",
    role: "Lead Developer",
    category: "Mobile App",
  },
  {
    id: "uag-international",
    title: "UAG International",
    description:
      "Car services app with sales, repairs, gallery, transactions, and a built-in Language Converter (English → Arabic)",
    tech: ["Flutter", "Supabase", "Payment Integration", "Language Converter (English → Arabic)"],
    fullDescription:
      "Includes vehicle listings, service booking, and payments, with an English to Arabic language converter for accessibility.",
    features: ["Vehicle listings", "Payment integration", "Transaction history", "English → Arabic converter"],
    images: [uag1, uag2, uag3, uag4, uag5, uag6, uag7],
    duration: "Ongoing",
    role: "Lead Developer",
    category: "Mobile App",
  },
  {
    id: "school-system",
    title: "School Management System",
    description:
      "A mobile app designed for parents to monitor their child's academic journey — attendance, marks, leave, notices and profile in one place.",
    tech: ["Flutter", "Supabase", "Authentication", "Parental Dashboard", "Language Converter (English → Urdu)"],
    fullDescription:
      "This app is built specifically for parents. They can view attendance, exam marks, apply for leave, check the notice board, and access their child's profile. It also supports an English → Urdu language converter for accessibility.",
    features: [
      "View student attendance",
      "Check exam marks",
      "Apply for leave",
      "Notice board for updates",
      "Child profile management",
      "Multi-language support (English → Urdu)",
    ],
    images: [school1, school2, school3, school4, school5, school6, school7, school8, school9],
    duration: "Ongoing",
    role: "Lead Developer",
    category: "Mobile App",
  },
  {
    id: "autofixia",
    title: "Autofixia",
    description: "Automobile management app with dashboards and user management",
    tech: ["React Native", "Firebase", "Charts"],
    fullDescription: "Tracks maintenance, repairs, and service history with dashboards and user management.",
    features: ["Maintenance scheduling", "Cost analytics", "Multi-user support"],
    images: [autofixiaImg1, autofixiaImg2],
    duration: "2 months",
    role: "Lead Developer",
    category: "Mobile App",
  },
  {
    id: "loyalty-hub",
    title: "Loyalty Hub",
    description:
      "Web platform for shops and customers — loyalty points, offers, menus, QR codes and payments.",
    fullDescription:
      "Loyalty Hub is a React + TypeScript web app where shops manage their profile, menu, offers and customers, and customers collect loyalty points and redeem rewards. It includes an admin area for shops, a public shop page, QR code pages, messages and payment methods.",
    tech: ["React", "TypeScript", "Vite", "CSS"],
    features: [
      "Shop and customer dashboards",
      "Loyalty points and offers",
      "Menu and public shop pages",
      "QR code pages for redemption",
      "Messages and payment methods",
      "Admin shop management",
    ],
    images: [loyaltyHub1, loyaltyHub2],
    duration: "2026",
    role: "Developer",
    category: "Web App",
    github: "https://github.com/amerhussain1/Loyalty-Hub-",
  },
  {
    id: "portfolio-site",
    title: "My Portfolio Website",
    description:
      "This website — a React + TypeScript portfolio with project galleries, dark/light theme and a contact form.",
    fullDescription:
      "My personal portfolio, built with React, TypeScript, Vite, Tailwind CSS and shadcn-ui. It has Home, About, Skills, Services, Portfolio and Contact pages, a detail page with an image gallery for every project, a dark/light theme toggle, and an EmailJS contact form.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn-ui", "Framer Motion"],
    features: [
      "Project grid with detail pages and galleries",
      "Dark / light theme toggle",
      "Working contact form",
      "Responsive mobile menu",
      "GitHub and LinkedIn links on every project",
    ],
    images: [portfolioSite1, portfolioSite2],
    duration: "Ongoing",
    role: "Solo Developer",
    category: "Web App",
    github: "https://github.com/amerhussain1/Potfolio",
  },
  {
    id: "railway-management",
    title: "Railway Management System",
    description:
      "C++ train reservation system — trains, classes, seat capacity, fares and passenger reservations.",
    fullDescription:
      "A C++ project that manages train reservations using classes and arrays for structured data handling. It supports operations on trains, train classes, capacities and reservations, with data validation, auto-generated ticket numbers and available-seat checks for any train and date.",
    tech: ["C++", "OOP", "Data Structures"],
    features: [
      "Insert, update, delete and search trains and classes",
      "Seat capacity and fare management per class",
      "Reservations with auto-generated ticket numbers",
      "Passenger validation (name and CNIC)",
      "Available seats for a train on a given date",
    ],
    images: [railway1, railway2],
    duration: "Completed",
    role: "Solo Developer",
    category: "Desktop / Console",
    github: "https://github.com/amerhussain1/Railway-Management-System",
  },
  {
    id: "tiny-tube",
    title: "Tiny Tube",
    description: "Kids' safety app with parental controls and content filtering",
    tech: ["Flutter", "Video APIs", "Security"],
    fullDescription: "Kid-safe video streaming app with parental controls and content filtering.",
    features: ["Parental controls", "Easy to use", "Safe browsing"],
    images: [tinyTube1, tinyTube2, tinyTube3, tinyTube4],
    duration: "1 month",
    role: "Lead Developer",
    category: "Mobile App",
  },
  {
    id: "card-saver",
    title: "Card Saver",
    description: "A React Native app for viewing and managing discount cards",
    tech: ["React Native", "Firebase", "Redux"],
    fullDescription: "Users can store and manage discount cards digitally.",
    features: ["Digital card storage", "Barcode scanning", "Cloud sync"],
    images: [cardSaverImg],
    duration: "1 month",
    role: "Lead Developer",
    category: "Mobile App",
  },
  {
    id: "calculator",
    title: "Calculator App",
    description: "Simple and elegant calculator built with React Native",
    tech: ["React Native", "JavaScript"],
    fullDescription: "A modern and elegant calculator app supporting basic and scientific calculations.",
    features: ["Arithmetic operations", "Scientific calculations"],
    images: [calculatorImg],
    duration: "3 weeks",
    role: "Solo Developer",
    category: "Mobile App",
  },
  {
    id: "tics-logo",
    title: "TICS Logo Design",
    description:
      "Logo design for TICS — Technology Innovation and Computing Society, in a futuristic white-and-blue neon style.",
    fullDescription:
      "Designed the official logo for TICS (Technology Innovation and Computing Society): a futuristic neon circle in a white-and-blue theme with the society's full name shown once. Delivered as a complete pack with transparent and final versions, plus a Canva-ready post with the text included in the image.",
    tech: ["Logo Design", "Branding", "Canva"],
    features: [
      "Futuristic neon circular logo",
      "White-and-blue theme, TICS in white",
      "Transparent PNG and final JPG pack",
      "Canva-ready social post with text in the image",
    ],
    images: [ticsLogo1, ticsLogo2],
    duration: "Completed (2026)",
    role: "Designer",
    category: "Design",
  },
  {
    id: "uniskin-contribution",
    title: "UniSkin — Open Source",
    description:
      "Open-source contribution: reported 7 confirmed issues in UniSkin, a Tailwind CSS v4 plugin — all 7 were fixed and merged.",
    fullDescription:
      "UniSkin lets developers write UI once with ui-* classes and swap the whole design system by changing one adapter word in CSS. I audited the repository and reported 7 confirmed issues covering a darkMode bug, unknown-option warnings, the React package publish path, interaction/accessibility tests, the CI matrix, screenshot policy, and Dependabot with a blocking audit. The maintainer fixed and merged all 7.",
    tech: ["Tailwind CSS v4", "TypeScript", "GitHub Issues", "Code Review"],
    features: [
      "7 issues reported, all closed as completed",
      "Found a real darkMode bug (fixed in PR #130)",
      "Accessibility and interaction test coverage",
      "CI, Dependabot and security audit improvements",
    ],
    images: [uniskin1, uniskin2],
    duration: "Dec 2026",
    role: "Open-Source Contributor",
    category: "Open Source",
    github: "https://github.com/Munawarhussain729/uniskin",
  },
];

export const getProject = (id: string | undefined): Project | undefined =>
  projects.find((project) => project.id === id);
