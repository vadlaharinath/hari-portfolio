
const projectsData = [
  {
    id: 1,
    title: "GitHub Profile Analyzer",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "REST API"
    ],
    description:
      "A REST API application that analyzes GitHub profiles using the GitHub API and stores profile information in MySQL.",
    overview:
      "Fetches any GitHub user's profile, repositories, and activity via the GitHub API, then saves and organizes the data in MySQL for quick lookup.",
    highlights: [
      "Fetches live profile & repo stats",
      "Stores structured data in MySQL",
      "Clean REST endpoints with Express.js"
    ],
    github:
      "https://github.com/vadlaharinath/github-profile-analyzer"
  },

  {
    id: 2,
    title: "Full Stack Online Voting System",
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "JWT"
    ],
    description:
      "A secure online voting platform with authentication, role-based access and real-time vote management.",
    overview:
      "Lets verified users log in securely, cast one vote per election, and view live results—with admin controls to manage candidates and polls.",
    highlights: [
      "JWT login & role-based access",
      "One-vote-per-user validation",
      "Real-time vote count updates"
    ],
    github:
      "https://github.com/vadlaharinath/VOTING-APPLICATION-USING-MERN-STACK"
  },

  {
    id: 3,
    title: "Zerodha Trading Platform",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS3"
    ],
    description:
      "A responsive frontend clone inspired by Zerodha with reusable React components and modern UI.",
    overview:
      "Recreates Zerodha's clean stock trading interface in React with responsive layouts, reusable UI components, and smooth dashboard navigation.",
    highlights: [
      "Modular reusable React components",
      "Responsive desktop & mobile layout",
      "Clean trading dashboard UI"
    ],
    github:
      "https://github.com/vadlaharinath/Zerodha-Trading-Platform-Clone-Full-Stack"
  },

  {
    id: 4,
    title: "Personal Portfolio",
    technologies: [
      "React.js",
      "CSS3",
      "JavaScript"
    ],
    description:
      "A modern animated portfolio showcasing projects, skills, resume and contact information.",
    overview:
      "An interactive nature-themed developer portfolio featuring a 3D Earth skills orbit, scroll-driven landscape transitions, and flip project cards.",
    highlights: [
      "7 scroll-linked nature scenes",
      "Interactive 3D Earth skills globe",
      "Dynamic background-aware UI"
    ],
    github:
      "https://github.com/vadlaharinath"
  }
];



export default projectsData;