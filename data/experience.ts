export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "mobiloitte",
    title: "Full Stack Developer Intern",
    company: "Mobiloitte",
    location: "New Delhi",
    period: "Present",
    current: true,
    responsibilities: [
      "Built AI-driven web apps integrating ML models into MERN-based solutions",
      "Developed RESTful APIs with Node.js & Express.js",
      "Optimized React.js UIs for better performance and user experience",
      "Used Cursor AI and Qoder AI tools for AI-assisted frontend and backend code generation",
      "Collaborated with cross-functional teams in Agile environment using GitHub",
      "Developed a complete backend API for a Blog Web App using Golang"
    ],
  },
  {
    id: "bvicam",
    title: "Web Developer Intern",
    company: "BVICAM",
    location: "New Delhi",
    period: "Past",
    current: false,
    responsibilities: [
      "Contributed to the 'Manzil' magazine website using React and Strapi CMS",
      "Built responsive homepage with modern UI/UX",
      "Integrated Strapi APIs for dynamic content management",
      "Collaborated in Agile team using Git for version control"
    ],
  },
];

