export const GITHUB_USERNAME = "jlaura19";

export const credentials = [
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy · Python Institute",
    completed: "Feb 19, 2026",
  },
  {
    title: "Social Media Marketing Certificate",
    issuer: "Brightermonday Kenya / Arifu",
    completed: "Nov 18, 2025",
    id: "CERT-000000000351",
  },
  {
    title: "Digital Awareness",
    issuer: "African Advanced Level Telecommunications Institute (AFRALTI)",
    completed: "Jan 8, 2025",
  },
  {
    title: "Cybersecurity and Emerging Technologies Awareness Training",
    issuer: "ICT Authority, Kenya",
    completed: "Dec 14, 2024",
    id: "ICTA-1734202986-2344-19305",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    completed: "Jun 27, 2024",
  },
];

const cert = (title, message) => {
  const item = credentials.find((entry) => entry.title === title);
  return {
    type: "cert",
    message,
    title: item.title,
    org: item.issuer,
    period: item.completed,
    id: item.id,
    icon: "verified",
  };
};

/* Newest first, like `git log`. */
export const journey = [
  {
    type: "edu",
    head: true,
    message: "wip: BSc Software Engineering",
    title: "Bachelor of Science in Software Engineering",
    org: "United States International University – Africa (USIU-Africa)",
    period: "Expected graduation: 2027",
    icon: "school",
    body: [
      "Software design, relational databases, and systems thinking.",
      "Balanced with technical writing and research skills that sharpen how I document and communicate my work.",
    ],
  },
  {
    type: "lead",
    message: "feat: organise the student leadership retreat",
    title: "Student Leadership & Retreat Committee Organizer",
    org: "USIU-Africa · Nairobi, Kenya",
    period: "July 2026 – August 2026",
    icon: "groups",
    body: [
      "Prepared program schedules, breakout-session guides, and feedback forms for the annual student leadership retreat.",
      "Coordinated logistics and communication across student groups to support a smooth event.",
    ],
  },
  cert("Python Essentials 1", "cert: python essentials 1"),
  {
    type: "work",
    message: "feat: join university operations as work-study assistant",
    title: "Student Work-Study Assistant",
    org: "USIU-Africa · Nairobi, Kenya",
    period: "January 2026 – Present",
    icon: "support_agent",
    body: [
      "Provide administrative and operational support across university departments.",
      "Collaborate with faculty and peers on program scheduling, event coordination, and documentation.",
    ],
  },
  cert("Social Media Marketing Certificate", "cert: social media marketing"),
  cert("Digital Awareness", "cert: digital awareness"),
  cert(
    "Cybersecurity and Emerging Technologies Awareness Training",
    "cert: cybersecurity & emerging tech (ICTA)",
  ),
  cert("Introduction to Cybersecurity", "cert: introduction to cybersecurity"),
  {
    type: "lead",
    message: "init: co-found the Math Club",
    title: "Math Club Chair / Vice Chair",
    org: "USIU-Africa · Nairobi, Kenya",
    period: "Two consecutive years",
    icon: "calculate",
    body: [
      "Co-founded and launched the Math Club as Vice Chair, establishing its foundations and promoting mathematical awareness.",
      "Served as Chair the following year, organizing activities and encouraging analytical thinking across the student body.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    skills: ["JavaScript", "Python", "Java", "HTML", "CSS"],
  },
  {
    title: "Web & mobile",
    icon: "devices",
    skills: ["React", "Vite", "Responsive UI", "Flutter"],
  },
  {
    title: "Tools & systems",
    icon: "settings",
    skills: ["Git & GitHub", "REST APIs", "Linux", "Docker"],
  },
  {
    title: "Focus areas",
    icon: "shield",
    skills: ["Cybersecurity", "Cloud fundamentals", "Accessibility", "Testing"],
  },
  {
    title: "From USIU-Africa coursework",
    icon: "school",
    skills: [
      "Relational database design",
      "Technical & academic writing",
      "Research & analysis",
      "Prompt engineering",
      "Natural language understanding",
      "Time management",
    ],
  },
];
