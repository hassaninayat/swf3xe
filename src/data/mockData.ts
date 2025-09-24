// src/data/mockData.ts

import { Service, Testimonial, FAQ, TeamMember } from "@/types"

// Hero Section
export const heroSection = {
  headline: "Building the Future, Restoring the Past",
  subheadline:
    "Your trusted partner for quality, innovation, and integrity in construction.",
  backgroundImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
  ctaText: "Request a Quote",
  ctaLink: "/#contact",
}

// About Section
export const aboutSection = {
  heading: "About Skyline Construction Group",
  mission:
    "At Skyline Construction Group, our mission is to deliver top-tier construction solutions rooted in reliability, craftsmanship, and lasting value. From conception to completion, we help shape spaces that define tomorrow.",
  description:
    "With over 25 years of experience, Skyline Construction Group has completed hundreds of residential, commercial, and industrial projects for satisfied clients. Our award-winning business is owned, operated, and inspired by a passionate team committed to excellence and unwavering integrity.",
  values: [
    {
      title: "Quality & Integrity",
      description:
        "We never compromise on standards — every project is built to last.",
    },
    {
      title: "Client Focused",
      description:
        "Open, honest communication and customer-first solutions drive everything we do.",
    },
    {
      title: "Innovation",
      description:
        "From advanced materials to cutting-edge sustainability, we embrace progress for the better.",
    },
  ],
  team: [
    {
      name: "Melissa Carter",
      role: "Founder & CEO",
      photo:
        "https://randomuser.me/api/portraits/women/68.jpg",
      bio: "Vision-driven leader with 20+ years’ industry experience shaping exceptional teams and breakthrough results. Passionate about safe, efficient construction management and sustainable design.",
      socials: {
        linkedin: "https://linkedin.com/in/melissacarter",
      },
    },
    {
      name: "James Lee",
      role: "Head of Operations",
      photo:
        "https://randomuser.me/api/portraits/men/74.jpg",
      bio: "With an eye for detail, James ensures each build proceeds smoothly, on time, and on budget.",
      socials: {
        linkedin: "https://linkedin.com/in/jameslee",
      },
    },
    {
      name: "Hannah Ochoa",
      role: "Lead Architect",
      photo:
        "https://randomuser.me/api/portraits/women/65.jpg",
      bio: "Award-winning architect blending creativity with functionality for projects that inspire.",
      socials: {
        linkedin: "https://linkedin.com/in/hannahochoa",
      },
    },
  ] as TeamMember[],
  image:
    "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1600&q=80",
}

// Services Section
export const services: Service[] = [
  {
    id: "s1",
    name: "Construction Management",
    description:
      "From pre-construction planning through timely project delivery, our Construction Management guarantees seamless workflow and excellent coordination among all parties.",
    icon: "Briefcase",
    image:
      "https://images.unsplash.com/photo-1556913478-bfa944c5dc36?auto=format&fit=crop&w=800&q=80",
    link: "/services/construction-management",
  },
  {
    id: "s2",
    name: "Design & Build",
    description:
      "Comprehensive, integrated design-build services — efficient, cost-effective, and creative solutions custom-built to client needs.",
    icon: "Palette",
    image:
      "https://images.unsplash.com/photo-1503389152951-9c3da8fc0f82?auto=format&fit=crop&w=800&q=80",
    link: "/services/design-build",
  },
  {
    id: "s3",
    name: "Renovations & Remodeling",
    description:
      "Transform the ordinary into extraordinary. Our team specializes in residential and commercial renovations, maximizing functionality and beauty.",
    icon: "Sparkles",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
    link: "/services/renovations-remodeling",
  },
  {
    id: "s4",
    name: "Pre-Construction Consulting",
    description:
      "Feasibility studies, site analysis, permitting guidance, and transparent budgeting to set every build off on the right foot.",
    icon: "Users",
    image:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    link: "/services/pre-construction",
  },
  {
    id: "s5",
    name: "Sustainable Building Solutions",
    description:
      "From eco-friendly materials to energy-saving systems, our team champions green construction for the future of your project — and the planet.",
    icon: "Leaf",
    image:
      "https://images.unsplash.com/photo-1449247613801-ab06418e2861?auto=format&fit=crop&w=800&q=80",
    link: "/services/sustainability",
  },
  {
    id: "s6",
    name: "General Contracting",
    description:
      "The foundation of every project — skilled, reliable, and process-driven construction for structural excellence.",
    icon: "Hammer",
    image:
      "https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?auto=format&fit=crop&w=800&q=80",
    link: "/services/general-contracting",
  },
]

// Testimonials Section
export const testimonials: Testimonial[] = [
  {
    name: "Sarah Thompson",
    role: "Homeowner, Lakeview Residence",
    photo: "https://randomuser.me/api/portraits/women/45.jpg",
    rating: 5,
    testimonial:
      "Skyline Construction Group surpassed my expectations in every way! The team was courteous, professional, and detailed. Communication was smooth, and my project was completed on time—even ahead of schedule. Highly recommended for anyone who values quality and trust.",
  },
  {
    name: "Jack Reynolds",
    role: "Managing Director, Stellar Offices",
    photo: "https://randomuser.me/api/portraits/men/46.jpg",
    rating: 4,
    testimonial:
      "We entrusted Skyline with our commercial buildout, and the results speak for themselves: beautiful craftsmanship, modern design, and an entire process handled with remarkable transparency.",
  },
  {
    name: "Lina Patel",
    role: "Facility Manager, GreenTech",
    photo: "https://randomuser.me/api/portraits/women/22.jpg",
    rating: 5,
    testimonial:
      "What impressed me most was their flexibility—they happily adapted to new ideas and challenges mid-project. I also appreciate their genuine commitment to sustainable building practices.",
  },
  {
    name: "Martin Zhu",
    role: "General Contractor",
    photo: "https://randomuser.me/api/portraits/men/57.jpg",
    rating: 4,
    testimonial:
      "Working alongside the Skyline team was a pleasure. Their site safety, clear scheduling, and communication made operations smooth and efficient. Thanks for an excellent partnership.",
  },
]

// FAQs Section
export const faqs: FAQ[] = [
  {
    question: "What types of construction projects do you handle?",
    answer:
      "We manage a diverse portfolio including residential, commercial, and industrial builds, as well as large-scale renovations and specialty projects.",
  },
  {
    question: "Are you insured and licensed?",
    answer:
      "Absolutely. Skyline Construction Group is fully licensed, insured, and committed to meeting or exceeding all regulatory requirements for safety and quality.",
  },
  {
    question: "How do I start a project with you?",
    answer:
      "Start by reaching out via our contact form or by phone. We offer a complimentary consultation to discuss your vision and define the next steps.",
  },
  {
    question: "Do you offer eco-friendly or energy-efficient building options?",
    answer:
      "Yes! We are passionate about green building and provide a range of sustainable construction solutions and upgrades for environmentally conscious clients.",
  },
  {
    question: "Will I have a dedicated project manager?",
    answer:
      "Each client is paired with a dedicated project manager for streamlined communication and single-point accountability from start to finish.",
  },
]

// Contact Section
export const contactInfo = {
  address: "234 Aurora Ave, Suite 700, Hillside, IL 60162",
  phone: "+1 (312) 555-0199",
  email: "info@skylineconstruct.com",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3104.784169498597!2d-87.92418538464744!3d41.846495379223425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x5e396e123234bbfd!2sAurora%20Ave!5e0!3m2!1sen!2sus!4v1641366345346!5m2!1sen!2sus",
}

// Navigation Menu Items
export const navMenu = [
  { label: "Home", link: "/#" },
  { label: "About", link: "/#about" },
  { label: "Services", link: "/#services" },
  { label: "Projects", link: "/#projects" },
  { label: "Testimonials", link: "/#testimonials" },
  { label: "FAQs", link: "/#faqs" },
  { label: "Contact", link: "/#contact" },
]

// Footer Navigation & Socials
export const footerLinks = [
  { label: "Privacy Policy", link: "/privacy" },
  { label: "Terms of Service", link: "/terms" },
  { label: "Careers", link: "/careers" },
]
export const socialLinks = [
  {
    label: "LinkedIn",
    url: "https://linkedin.com/company/skylineconstruct",
    icon: "Linkedin",
  },
  {
    label: "Instagram",
    url: "https://instagram.com/skylineconstruct",
    icon: "Instagram",
  },
  {
    label: "Facebook",
    url: "https://facebook.com/skylineconstruct",
    icon: "Facebook",
  },
]

// Booking (Appointment) Section
export const booking = {
  heading: "Request a Free Consultation",
  subheading:
    "Schedule a meeting with our experts. Let's turn your vision into reality.",
  calendarDescription:
    "Choose a date and time that works best for you and we’ll confirm your appointment within one business day.",
}

// Blog/Project Showcase (for development/mockup purposes)
export const projects = [
  {
    id: "p1",
    name: "Horizon Apartment Complex",
    description:
      "A multi-family, LEED-certified community featuring energy-efficient systems and vibrant communal spaces.",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=800&q=80",
    category: "Residential",
    url: "/projects/horizon-apartment-complex",
    year: 2023,
  },
  {
    id: "p2",
    name: "HarborTech HQ",
    description:
      "An adaptive reuse of an industrial warehouse into a modern, open-concept tech headquarters with sustainable finishes.",
    image: "https://images.unsplash.com/photo-1465101178521-c1a9136a7e9f?auto=format&fit=crop&w=800&q=80",
    category: "Commercial",
    url: "/projects/harbortech",
    year: 2022,
  },
  {
    id: "p3",
    name: "Elm Grove Elementary Expansion",
    description:
      "Extensive school addition and renovation, including updated classrooms, gymnasium, and multipurpose spaces.",
    image: "https://images.unsplash.com/photo-1485192041208-7318bf7c5d67?auto=format&fit=crop&w=800&q=80",
    category: "Institutional",
    url: "/projects/elm-grove",
    year: 2024,
  },
]

// Newsletter Signup (for development/mockup purposes)
export const newsletter = {
  headline: "Stay Updated on Projects & Innovations",
  description:
    "Join our newsletter — get exclusive stories, industry tips, and project updates delivered monthly.",
  cta: "Subscribe",
  placeholder: "Your email address",
}

// Design system tokens (development sample for theme integration)
export const designTokens = {
  colors: {
    brandBlue: "oklch(54.8% 0.188 255.2)",
    accent: "oklch(74% 0.176 234)",
    secondary: "oklch(89.5% 0 0)",
    background: "oklch(98% 0 0)",
    text: "oklch(24% 0 0)",
    darkBg: "oklch(21.67% 0.03 255.2)",
    white: "oklch(100% 0 0)",
  },
  borderRadius: {
    base: "16px",
    btn: "12px",
    card: "24px",
  },
  shadow: {
    xs: "0 1px 2px 0 oklch(0% 0 0 / 0.08)",
    md: "0 8px 32px 0 oklch(54.8% 0.188 255.2 / 0.13), 0 1.5px 3px 0 oklch(54.8% 0.188 255.2 / 0.04)",
    xl: "0 24px 36px -12px oklch(54.8% 0.188 255.2 / 0.24), 0 1.5px 3px 0 oklch(54.8% 0.188 255.2 / 0.10)",
  },
  typography: {
    heading:
      "'Roboto Slab', 'Merriweather', serif",
    body: "'Inter', 'Segoe UI', sans-serif",
    scale: {
      xs: "12px",
      sm: "14px",
      base: "16px",
      lg: "18px",
      xl: "24px",
      "2xl": "32px",
      "3xl": "48px",
      "4xl": "64px",
    },
    weights: {
      thin: 100,
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
      black: 900,
    },
  },
}

const mockData = {
  heroSection,
  aboutSection,
  services,
  testimonials,
  faqs,
  contactInfo,
  navMenu,
  footerLinks,
  socialLinks,
  booking,
  projects,
  newsletter,
  designTokens,
}

export default mockData