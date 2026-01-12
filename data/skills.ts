export interface Skill {
  name: string;
  category: "languages" | "web" | "databases" | "tools" | "soft";
}

export const skills: Skill[] = [
  // Languages
  { name: "Java", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "Dart", category: "languages" },
  { name: "Golang", category: "languages" },
  { name: "SQL", category: "languages" },
 
  
  // Web Technologies
  { name: "Flutter", category: "web" },
  { name: "HTML5", category: "web" },
  { name: "CSS3", category: "web" },
  { name: "React.js", category: "web" },
  { name: "Next.js", category: "web" },
  { name: "Node.js", category: "web" },
  { name: "Express.js", category: "web" },
  { name: "Bootstrap", category: "web" },
  { name: "Tailwind CSS", category: "web" },
  
  
  // Databases
  { name: "MySQL", category: "databases" },
  { name: "MongoDB", category: "databases" },
  
  // Tools & Platforms
  { name: "VS Code", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "Swagger", category: "tools" },
  { name: "Cursor", category: "tools" },
  { name: "Qoder", category: "tools" },
  { name: "Co-pilot", category: "tools" },
  { name: "Supabase", category: "tools" },
  { name: "Strapi CMS", category: "tools" },
  
  // Soft Skills
  { name: "Problem-Solving", category: "soft" },
  { name: "Team Collaboration", category: "soft" },
  { name: "Innovation", category: "soft" },
  { name: "Leadership", category: "soft" },
];

export const skillCategories = {
  languages: "Languages",
  web: "Web Technologies",
  databases: "Databases",
  tools: "Tools / Platforms",
  soft: "Soft Skills",
};

