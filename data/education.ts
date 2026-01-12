export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  description?: string;
}

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Bharati Vidyapeeth's Inst. of Computer Applications and Management",
    location: "New Delhi",
    period: "Aug 2023 – May 2025",
    score: "CGPA: 8.4",
    description: "Graduated with excellent academic performance",
  },
  {
    id: "bsc",
    degree: "Bachelor of Science (B.Sc.)",
    institution: "Government Madhav Science College",
    location: "Ujjain, Madhya Pradesh",
    period: "Aug 2020 – June 2023",
    score: "74.63%",
    description: "Strong foundation in computer science",
  },
  {
    id: "12th",
    degree: "12th Grade (Higher Secondary)",
    institution: "Elite H S School",
    location: "Bhopal, Madhya Pradesh",
    period: "2019",
    score: "82.6%",
    description: "Madhya Pradesh Board of Secondary Education",
  },
  {
    id: "10th",
    degree: "10th Grade (Secondary)",
    institution: "Elite H S School",
    location: "Bhopal, Madhya Pradesh",
    period: "2017",
    score: "78.6%",
    description: "Madhya Pradesh Board of Secondary Education",
  },
];

