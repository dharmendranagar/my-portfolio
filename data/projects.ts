export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  period: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "mediconnect",
    title: "MediConnect – Medical Appointment System",
    description: "A full-stack medical appointment management system designed to simplify doctor–patient interaction. The app allows patients to browse doctors, book appointments, and track schedules, while doctors can manage daily appointments, update availability, and monitor bookings.",
    techStack: ["Flutter", "Dart", "Node.js", "Express.js", "MongoDB","JWT","Swagger"],
    features: [
      "Browse and search doctors",
      "Book appointments with ease",
      "Track appointment schedules",
      "Doctor dashboard for managing appointments",
      "Update doctor availability",
      "Monitor daily bookings",
      "Secure authentication system",
      "Complete CRUD features",
      "Seamless end-to-end workflow"
    ],
    period: "Dec 2025",
    githubUrl: "#", // Add actual GitHub URL
    liveUrl: "#", // Add actual live URL if available
  },
  {
    id: "green-nursery",
    title: "Green Nursery – Online Plant Nursery Website",
    description: "A clean and minimal web application for browsing, learning about, and purchasing plants online. It focuses on simplicity, smooth UI experience, and responsiveness. Built using only HTML, CSS, and JavaScript for fast loading speed and a lightweight experience.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Browse different plants",
      "Read care tips for each plant",
      "View individual plant pages",
      "Basic shopping cart functionality",
      "Clean and minimal design",
      "Smooth UI experience",
      "Fully responsive design",
      "Fast loading speed",
      "Lightweight experience"
    ],
    period: "Sep 2025",
    githubUrl: "#", // Add actual GitHub URL
    liveUrl: "#", // Add actual live URL if available
  },
  {
    id: "skill-verse",
    title: "Skill Verse – E-learning Platform",
    description: "A full-stack e-learning platform developed using React.js, Node.js, Express.js, and MongoDB. Features secure authentication, payment integration, and a responsive user interface.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Cashfree"],
    features: [
      "Secure user authentication with JWT",
      "Integrated Cashfree for online payments",
      "Responsive and user-friendly UI",
      "Browse, purchase, and access course materials",
      "MVC architecture",
      "RESTful APIs for seamless frontend-backend interaction"
    ],
    period: "Aug 2023 – Dec 2024",
    githubUrl: "#", // Add actual GitHub URL
    liveUrl: "#", // Add actual live URL if available
  },
  {
    id: "say-hire",
    title: "SayHire – AI Recruiter Voice Agent",
    description: "An AI-powered voice recruitment agent built using Next.js, React, Vapi API, and Supabase. Enables real-time, natural voice conversations simulating human recruiters.",
    techStack: ["Next.js", "React", "Vapi API", "Supabase"],
    features: [
      "AI-powered voice recruitment agent",
      "Real-time, natural voice conversations",
      "Intelligent prompt chaining",
      "Simulates human recruiters",
      "Supabase authentication and real-time session storage",
      "Dynamic candidate management"
    ],
    period: "May 2025",
    githubUrl: "#", // Add actual GitHub URL
    liveUrl: "#", // Add actual live URL if available
  },
];

