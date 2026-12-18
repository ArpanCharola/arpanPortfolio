// src/data/skills.ts
// IMPORTANT: You must create all these png files in the public/images/icons/ folder.

export const allSkills = [
    // Fullstack Development
    { name: "React.js", iconPath: "/images/icons/react.png", group: "Fullstack" },
    { name: "Node.js", iconPath: "/images/icons/nodejs.png", group: "Fullstack" },
    { name: "Express.js", iconPath: "/images/icons/express.png", group: "Fullstack" },
    { name: "Next.js", iconPath: "/images/icons/nextjs.png", group: "Fullstack" },
    { name: "Tailwind CSS", iconPath: "/images/icons/tailwind.png", group: "Fullstack" },
    { name: "JavaScript", iconPath: "/images/icons/javascript.png", group: "Fullstack" },
    { name: "HTML", iconPath: "/images/icons/html.png", group: "Fullstack" },
    { name: "Three.js", iconPath: "/images/icons/threejs.svg", group: "Fullstack" },
    
    // Programming & Core
    { name: "Python", iconPath: "/images/icons/python.png", group: "Programming" },
    { name: "Java", iconPath: "/images/icons/java.png", group: "Programming" },
    { name: "C++", iconPath: "/images/icons/cpp.png", group: "Programming" },
    { name: "C", iconPath: "/images/icons/c.png", group: "Programming" },
    { name: "SQL", iconPath: "/images/icons/sql.png", group: "Programming" },
    
    // AI/ML & Data
    { name: "PyTorch", iconPath: "/images/icons/pytorch.png", group: "AI/ML" },
    { name: "NumPy", iconPath: "/images/icons/numpy.png", group: "AI/ML" },
    { name: "Matplotlib", iconPath: "/images/icons/matplotlib.png", group: "AI/ML" },
    
    // Databases & Cloud
    { name: "AWS", iconPath: "/images/icons/aws.png", group: "Cloud" },
    { name: "MongoDB", iconPath: "/images/icons/mongodb.png", group: "Cloud" },
    { name: "MySQL", iconPath: "/images/icons/mysql.png", group: "Cloud" },
    { name: "PostgreSQL", iconPath: "/images/icons/postgresql.png", group: "Cloud" },
    { name: "Firebase", iconPath: "/images/icons/firebase.png", group: "Cloud" },
    
    // Tools & Platforms
    { name: "Git", iconPath: "/images/icons/git.png", group: "Tools" },
    { name: "GitHub", iconPath: "/images/icons/github.png", group: "Tools" },
    { name: "Postman", iconPath: "/images/icons/postman.png", group: "Tools" },
    { name: "Playwright", iconPath: "/images/icons/playwright.svg", group: "Tools" },

    // AI Tools
    { name: "Claude Code", iconPath: "/images/icons/claudecode.svg", group: "AI Tools" },
    { name: "Codex", iconPath: "/images/icons/codex.svg", group: "AI Tools" },

    // Deployment
    { name: "Docker", iconPath: "/images/icons/docker.svg", group: "Deployment" },
    { name: "Cloudflare R2", iconPath: "/images/icons/cloudflarer2.svg", group: "Deployment" },
    { name: "Railway", iconPath: "/images/icons/railway.svg", group: "Deployment" },
    { name: "Vercel", iconPath: "/images/icons/vercel.svg", group: "Deployment" },
    { name: "cPanel", iconPath: "/images/icons/cpanel.svg", group: "Deployment" },
];

// Helper function to group the skills by category
export const groupedSkills = allSkills.reduce((acc, skill) => {
    (acc[skill.group] = acc[skill.group] || []).push(skill);
    return acc;
}, {} as Record<string, typeof allSkills>);

// You will use the 'groupedSkills' object in the component.