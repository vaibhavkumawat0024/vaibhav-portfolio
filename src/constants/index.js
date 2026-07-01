import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  tailwind,
  threejs,
  
  python,
  fastapi,
  tensorflow,
  huggingface,
  gradcap,
  roadbuddy,
  summarization,
  briskcovey,
  docker,
  postgresql,
  aws
} from '../assets';

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "AI/ML Engineer",
    icon: web,
  },
  {
    title: "NLP Specialist",
    icon: mobile,
  },
  {
    title: "Backend API Developer",
    icon: backend,
  },
  {
    title: "MLOps & Cloud Deployments",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: python,
  },
  {
    name: "FastAPI",
    icon: fastapi,
  },
  {
    name: "TensorFlow",
    icon: tensorflow,
  },
  {
    name: "Hugging Face",
    icon: huggingface,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "AI/ML Engineer",
    company_name: "Briskcovey Technologies",
    icon: briskcovey,
    iconBg: "#383E56",
    date: "May 2026 - Present",
    points: [
      "Worked across the complete ML lifecycle, covering data cleaning, feature engineering, model training, evaluation, and rollout.",
      "Built and fine-tuned NLP models for practical language-processing use cases, deepening expertise in text-based machine learning.",
      "Converted trained models into production-ready APIs and integrated them into full-stack applications.",
      "Sharpened independent debugging and optimization skills while maintaining live systems in cloud environments."
    ],
  },
  {
    title: "B.Tech, Computer Science Engineering (AI)",
    company_name: "SBCET, Jaipur (Affiliated with RTU Kota)",
    icon: gradcap,
    iconBg: "#1d1836",
    date: "Expected May 2026",
    points: [
      "Specialized in Artificial Intelligence and Machine Learning coursework.",
      "Maintained a strong academic record with 7+ CGPA till last semester.",
      "Gained hands-on experience in Data Structures & Algorithms, SQL databases, and machine learning foundations."
    ],
  },
  {
    title: "XII (Science – PCM)",
    company_name: "Oxford International Academy",
    icon: gradcap,
    iconBg: "#383E56",
    date: "Completed Jan 2023",
    points: [
      "Completed senior secondary education focusing on Physics, Chemistry, and Mathematics (PCM).",
      "Developed a strong analytical foundation and problem-solving mindset."
    ],
  },
];

const certifications = [
  {
    title: "Certified Data Science Professional",
    issuer: "Oracle Cloud Infrastructure 2025",
    description: "Validation of advanced cloud-based data science skills, covering model building, training, and deployment on OCI.",
    badgeColor: "blue-text-gradient",
  },
  {
    title: "MongoDB Skill",
    issuer: "IIT Kanpur",
    description: "Specialized training in NoSQL database structures, document schemas, aggregation frameworks, and performance scaling.",
    badgeColor: "green-text-gradient",
  },
  {
    title: "Web Development Certificate",
    issuer: "Samyak",
    description: "Comprehensive practical training in modern frontend and backend web development technologies.",
    badgeColor: "pink-text-gradient",
  },
  {
    title: "Developing Soft Skills and Personality",
    issuer: "NPTEL",
    description: "Focused training on communication, critical thinking, teamwork, leadership, and emotional intelligence.",
    badgeColor: "white-text-gradient",
  },
  {
    title: "Power BI Workshop",
    issuer: "Office Master",
    description: "Hands-on certification for data visualization, dashboard design, business intelligence modeling, and data analytics.",
    badgeColor: "orange-text-gradient",
  },
];

const projects = [
  {
    name: "RoadBuddy — AI Road Trip Planner",
    description:
      "A full-stack trip-planning platform for Indian travelers designed with seven original AI features: context-aware trip planner, waypoint gems recommender, multi-turn trip chatbot, journal summarizer, and route safety analyzer with hazard scoring. Features 9 web pages including a 4-step itinerary planner with Google Maps routing.",
    tags: [
      {
        name: "FastAPI",
        color: "blue-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "green-text-gradient",
      },
      {
        name: "Groq & Llama3",
        color: "pink-text-gradient",
      },
      {
        name: "Render",
        color: "white-text-gradient",
      },
    ],
    image: roadbuddy,
    source_code_link: "https://github.com/vaibhavkumawat0024",
  },
  {
    name: "Text Summarization API",
    description:
      "A production-grade text summarization system combining abstractive and extractive techniques. Fine-tuned BART and T5 transformer models on domain-specific text and wrapped them in a FastAPI endpoint. Containerized with Docker and deployed on AWS (SageMaker + Lambda) with full CI/CD deployment pipelines.",
    tags: [
      {
        name: "FastAPI",
        color: "blue-text-gradient",
      },
      {
        name: "PyTorch & Transformers",
        color: "green-text-gradient",
      },
      {
        name: "Docker",
        color: "pink-text-gradient",
      },
      {
        name: "AWS (SageMaker/Lambda)",
        color: "orange-text-gradient",
      },
    ],
    image: summarization,
    source_code_link: "https://github.com/vaibhavkumawat0024",
  },
];

export { services, technologies, experiences, certifications, projects };
