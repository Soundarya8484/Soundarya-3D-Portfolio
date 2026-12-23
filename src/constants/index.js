import {
  code, concepts, designs, ideas,
  logo, portfolio, about, skills, contact,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "achievement", title: "Achievement" },
  { id: "contact", title: "Contact" },
];

const achievements = [
  { title: ["NPTEL Elite Certificate"], company_name: "IIT Kharagpur", icon: logo, iconBg: "#383E56", date: "", points: ["NPTEL Elite Certificate – IIT Kharagpur"] },
  { title: ["Oracle Java Foundation Associate"], company_name: "Oracle", icon: logo, iconBg: "#383E56", date: "2025", points: ["Oracle Java Foundation Associate"] },
  { title: ["NPTEL Certifications"], company_name: "NPTEL", icon: logo, iconBg: "#383E56", date: "2024–2025", points: ["Renewable Energy Sources – NPTEL 2024", "Introduction to Machine Learning – NPTEL 2025"] },
  { title: ["Additional Certifications"], company_name: "Coursera", icon: logo, iconBg: "#383E56", date: "", points: ["Ordered Data Structures", "How to Write and Publish a Scientific Paper – Coursera", "Developing Frontend Apps with React"] },
  { title: ["Oracle Cloud Infrastructure"], company_name: "Oracle", icon: logo, iconBg: "#383E56", date: "2025", points: ["Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate"] },
  { title: ["AI-Powered Data Analytics"], company_name: "", icon: logo, iconBg: "#383E56", date: "", points: ["AI-Powered Data Analytics Intensive Program"] },
  { title: ["HackerRank"], company_name: "HackerRank", icon: logo, iconBg: "#383E56", date: "", points: ["1 Star"] },
  { title: ["State-Level Writing Competition"], company_name: "", icon: logo, iconBg: "#383E56", date: "", points: ["State-Level Writing Competition Winner", "Published Author – Government of Karnataka book, Namma Prayanadha Hejjegalu"] },
  { title: ["Leadership"], company_name: "Alliance University", icon: logo, iconBg: "#383E56", date: "", points: ["Deputy Chief of Kannada Club"] },
  { title: ["Internship Experience"], company_name: "Airkrit India", icon: logo, iconBg: "#383E56", date: "Jun 2026", points: ["Data Analyst Intern", "Six-month internship duration stated in the offer letter"] },
  { title: ["Frontend Development Training"], company_name: "Alfido Tech", icon: logo, iconBg: "#383E56", date: "", points: ["Frontend Web Development training / internship"] },
];

const projects = [
  {
    name: "ToyWorld – E-commerce Website",
    description: "A toy e-commerce website featuring toy discovery, age-based browsing, bestsellers, gift finding, product search, account and cart experiences. Built as a responsive React project.",
    tags: ["React", "JavaScript", "HTML", "CSS", "E-commerce"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient", "violet-text-gradient", "orange-text-gradient"][i] })),
    image: new URL("../assets/project/toyworld.webp", import.meta.url).href,
    images: [new URL("../assets/project/toyworld.webp", import.meta.url).href],
    source_code_link: "https://github.com/Soundarya8484/Toyworld-react",
    live_demo_link: "https://toyworldonline.vercel.app/",
    features: ["Browse toys and discover products", "Shop by age and explore bestsellers", "Search products and manage a shopping cart", "Responsive e-commerce interface"],
  },
  {
    name: "LearnGen – Adaptive Personalized Learning Platform Using Generative AI",
    description: "An adaptive personalized learning platform that uses generative AI to support student learning through learner-focused content, progress insights and targeted learning support.",
    tags: ["React", "FastAPI", "Generative AI"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient"][i] })),
    image: new URL("../assets/project/learn-gen-placeholder.svg", import.meta.url).href,
    images: [new URL("../assets/project/learn-gen-placeholder.svg", import.meta.url).href],
    source_code_link: "",
    live_demo_link: "",
    features: ["Personalized learning support", "Student performance insights", "Adaptive learning content and assessments"],
  },
  {
    name: "Explainable Hybrid Deep Learning Framework for PCOS Detection",
    description: "A research-oriented project focused on PCOS detection from ultrasound images using a hybrid deep learning approach, with explainability as a key consideration.",
    tags: ["Python", "Deep Learning", "Explainable AI", "Medical Imaging"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient", "violet-text-gradient"][i] })),
    image: new URL("../assets/project/pcos-placeholder.svg", import.meta.url).href,
    images: [new URL("../assets/project/pcos-placeholder.svg", import.meta.url).href],
    source_code_link: "",
    live_demo_link: "",
    features: ["Ultrasound-image-based PCOS detection", "Hybrid deep learning framework", "Explainability-focused model analysis"],
  },
  {
    name: "Airkrit Analytics – Data Analytics Projects",
    description: "A portfolio entry for data analytics work completed during the Data Analyst internship at Airkrit India. Specific project descriptions and tools can be added when supplied.",
    tags: ["Data Analytics", "SQL", "Excel", "Power BI"].map((name, i) => ({ name, color: ["blue-text-gradient", "green-text-gradient", "pink-text-gradient", "violet-text-gradient"][i] })),
    image: new URL("../assets/project/airkrit-placeholder.svg", import.meta.url).href,
    images: [new URL("../assets/project/airkrit-placeholder.svg", import.meta.url).href],
    source_code_link: "",
    live_demo_link: "",
    features: ["Data Analyst Intern – Airkrit India", "Internship offer dated 7 May 2026", "Six-month internship duration stated in offer letter"],
  },
];

const testimonials = [];
const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  { text: "Concepts", imgPath: concepts, font: "'Courier New', Courier, monospace" },
  { text: "Designs", imgPath: designs, font: "'Times New Roman', Times, serif" },
  { text: "Code", imgPath: code, font: "'Fira Mono', monospace" },
  { text: "Ideas", imgPath: ideas, font: "'Comic Sans MS', cursive, sans-serif" },
  { text: "Concepts", imgPath: concepts, font: "'Roboto', sans-serif" },
  { text: "Designs", imgPath: designs, font: "'Georgia', serif" },
  { text: "Code", imgPath: code, font: "'Source Code Pro', monospace" },
];
export { achievements, projects, testimonials, words };
