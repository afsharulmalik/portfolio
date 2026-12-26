export const profileData = {
  name: "MD AFSHARUL MALIK",
  shortBrand: "AFSHARUL MALIK",
  role: "Aspiring Software Engineer",
  email: "afsharulmalik@gmail.com",
  location: "Lucknow, Uttar Pradesh, India",
  summary:
    "BTech Computer Science & Engineering student (2027) focused on building scalable backend systems, clean REST APIs, and full-stack web applications using Java, Spring Boot, React, and SQL.",
  socials: {
    github: "https://github.com/afsharulmalik",
    linkedin: "https://www.linkedin.com/in/afsharulmalik",
    leetcode: "https://leetcode.com/u/afsharulmalik/",
    twitter: "https://x.com/afsharulmalik"
  },
  // Replace this URL with your own photo in /public/profile.jpg when ready
  heroPhoto:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
  journeyPhoto:
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80"
};

export const tapeItems = [
  "JAVA 21",
  "SPRING BOOT",
  "RESTFUL APIS",
  "DATA STRUCTURES & ALGORITHMS",
  "REACT.JS",
  "MYSQL & POSTGRESQL",
  "OOPs & DBMS",
  "GIT & GITHUB"
];

export const skillsData = [
  {
    id: "01",
    title: "Backend Development",
    description:
      "Designing reliable server-side logic, RESTful APIs, and authentication workflows with clean architecture.",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80",
    points: [
      "Java 21 (Core & Advanced Java)",
      "Spring Boot & Maven",
      "RESTful API Design & JWT Auth",
      "Role-Based Access Control"
    ]
  },
  {
    id: "02",
    title: "Database & SQL Engineering",
    description:
      "Structuring normalized relational schemas and writing optimized queries for real-world data operations.",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
    points: [
      "MySQL & PostgreSQL",
      "Schema Design & Normalization",
      "Complex Joins & Query Optimization",
      "LeetCode SQL 50 Badge Holder"
    ]
  },
  {
    id: "03",
    title: "Frontend Web Development",
    description:
      "Building responsive, clean, and recruiter-friendly user interfaces that connect seamlessly with backend APIs.",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    points: [
      "React.js Component Architecture",
      "HTML5, CSS3 & Modern JavaScript",
      "Responsive Design & Tailwind CSS",
      "API Integration & State Handling"
    ]
  },
  {
    id: "04",
    title: "Problem Solving & CS Core",
    description:
      "Strong computer science fundamentals honed through consistent daily algorithmic practice.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    points: [
      "220+ DSA Problems Solved on LeetCode",
      "Object-Oriented Programming (OOPs)",
      "DBMS, OS & Computer Networks",
      "Git, GitHub & VS Code Workflow"
    ]
  }
];

export const statsData = [
  {
    value: "220+",
    label: "DSA Questions Solved",
    sub: "LeetCode & GeeksforGeeks (SQL 50 Badge)"
  },
  {
    value: "03+",
    label: "Featured Projects",
    sub: "Full-Stack Java, Spring Boot MySQL & React"
  },
  {
    value: "04",
    label: "Core Focus Areas",
    sub: "Java, DSA, REST APIs & SQL Databases"
  },
  {
    value: "2027",
    label: "Graduation Year",
    sub: "BTech CSE · AKTU Lucknow"
  }
];

// Add new projects here anytime — the Projects section updates automatically!
export const projectsData = [
  {
    id: "campus-placement-portal",
    title: "Campus Placement Portal",
    category: "Full-Stack Web Application",
    period: "Aug 2026 – Oct 2026",
    description:
      "A role-based placement management system for students, recruiters, and admins featuring JWT authentication, job posting management, and student application tracking.",
    tech: ["Java 21", "Spring Boot", "React", "MySQL", "REST API", "JWT"],
    githubUrl: "https://github.com/afsharulmalik/CampusPlacementPortal",
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "college-connect",
    title: "CollegeConnect — FAQ Chatbot",
    category: "Backend & Web Application",
    period: "Oct 2026 – Nov 2026",
    description:
      "An interactive college FAQ chatbot answering student queries regarding college fees, hostel fees, library timings, and offered courses.",
    tech: ["Java", "Spring Boot", "MySQL", "HTML", "CSS"],
    githubUrl: "https://github.com/afsharulmalik/CollegeConnect",
    coverImage:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80"
  }
];

export const behindTheCodeData = [
  {
    number: "01",
    title: "Problem Solving",
    codeTag: "// analyze_before_coding()",
    description:
      "Before writing a single line of code, I focus on breaking down the problem, identifying edge cases, and choosing the right data structures and algorithms in Java so the logic stays clear and maintainable.",
    highlights: ["Logical Thinking", "DSA in Java", "Edge-Case Analysis"]
  },
  {
    number: "02",
    title: "Engineering Decisions",
    codeTag: "// design_clean_systems()",
    description:
      "When building backend applications with REST APIs and SQL databases, I prioritize clean schema design, structured endpoints, and clear role separation—concepts I applied directly while developing CollegeConnect and Campus Placement Portal (alongside ongoing backend work like GoRide).",
    highlights: ["REST APIs", "Database Design & SQL", "CollegeConnect & GoRide"]
  },
  {
    number: "03",
    title: "Learn. Build. Improve.",
    codeTag: "// iterate_and_ship()",
    description:
      "Becoming a strong Software Engineer is an iterative cycle. Every project, debugging session, and coding problem teaches me how to write cleaner code, catch mistakes earlier, and build better software than yesterday.",
    highlights: ["Practical Projects", "Debugging & Quality", "Continuous Growth"]
  }
];