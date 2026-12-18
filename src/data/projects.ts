// Single source of truth for Projects. Copy approved by Arpan (Dec 2026).
export type Project = {
  slug: string;
  title: string;
  role: string;
  summary: string;
  description: string;
  techStack: string[];
  image?: string; // optional screenshot under /public
  github?: string;
  status?: "live" | "coming-soon";
};

export const projects: Project[] = [
  {
    slug: "hackertube",
    title: "Hackertube",
    role: "Personal content feed",
    summary: "A personal feed that pulls good content from the platforms I use.",
    description: "A personal feed that pulls good content from the platforms I use.",
    techStack: [],
    github: "https://github.com/ArpanCharola/hackertube",
    status: "live",
  },
  {
    slug: "board-of-advisors",
    title: "Board of Advisors",
    role: "In progress",
    summary: "Coming soon.",
    description: "This project is in progress. Details will be added once it ships.",
    techStack: [],
    status: "coming-soon",
  },
  {
    slug: "peregrine-quill",
    title: "Peregrine Quill",
    role: "Full-stack web app",
    summary: "Turn any messy resume into a clean, ATS-ready document without losing a single word.",
    description:
      "Upload a PDF or DOCX, review every section in a live paginated A4 preview, then download a polished DOCX or PDF. Fully rule-based with no AI, and lossless: every line of the source lands in the output, nothing is added or dropped.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "Vercel", "Render"],
    github: "https://github.com/ArpanCharola/PeregrineQuill",
    status: "live",
  },
  {
    slug: "bharat-sanskriti",
    title: "Bharat Sanskriti: Explore Heritage of India",
    role: "Full-Stack Web App",
    summary: "A MERN app to explore India's culture and heritage.",
    description:
      "A deployed full-stack web application built with the MERN stack (React, Node.js, Express, MongoDB) and styled with Tailwind CSS. Its RESTful APIs are built in Express.js and tested with Postman, giving users a dynamic interface to explore India's diverse culture and heritage.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    image: "/images/projects/bss.png",
    github: "https://github.com/ArpanCharola/bharatSanskriti",
    status: "live",
  },
  {
    slug: "floral-synthesis",
    title: "Photorealistic Floral Synthesis",
    role: "AI/ML Deep Learning",
    summary: "A DCGAN that generates photorealistic flower images.",
    description:
      "A deep learning project that implements and trains a Deep Convolutional Generative Adversarial Network (DCGAN) with PyTorch and Python, fine-tuned to improve image quality metrics such as FID and Inception Score.",
    techStack: ["Python", "Deep Learning (DCGAN)", "PyTorch", "NumPy", "Jupyter"],
    image: "/images/projects/ml.png",
    github: "https://github.com/ArpanCharola/Photorealistic-Floral-Synthesis-A-DCGAN-Flower-Image-Generator",
    status: "live",
  },
  {
    slug: "embrace-thoughts",
    title: "Embrace Thoughts: Blog Website",
    role: "Next.js & Content Management",
    summary: "A fast, server-rendered blog platform on Next.js.",
    description:
      "A highly performant, server-rendered blog platform built on Next.js. It focuses on clean architecture, optimized routing, and SEO best practices to deliver fast, engaging technical content.",
    techStack: ["Next.js", "React.js", "Tailwind CSS", "PostgreSQL"],
    image: "/images/projects/blog.png",
    github: "https://github.com/ArpanCharola/Embrace_Thoughts",
    status: "live",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
