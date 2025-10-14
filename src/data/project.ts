// src/data/projects.ts

export const projectData = [
    {
        id: 1,
        title: "Bharat Sanskriti: Explore Heritage of India",
        role: "Full-Stack Web App",
        description: "A deployed Full-Stack Web Application built using the MERN stack (React, Node.js, Express, MongoDB) and styled with Tailwind CSS. It features robust RESTful APIs developed in Express.js and tested via Postman to provide a dynamic interface for users to explore India's diverse culture and heritage.",
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
        image: "/images/projects/bss.png", 
        github: "https://github.com/ArpanCharola/bharatSanskriti" 
    },
    {
        id: 2,
        title: "Photorealistic Floral Synthesis",
        role: "AI/ML Deep Learning",
        description: "A specialized Deep Learning project that successfully implemented and trained a Deep Convolutional Generative Adversarial Network (DCGAN) model using PyTorch and Python. Focused on fine-tuning the model to improve image quality metrics such as FID and Inception Score.",
        techStack: ["Python", "Deep Learning (DCGAN)", "PyTorch", "NumPy", "Jupyter"],
        image: "/images/projects/ml.png",
        github: "https://github.com/ArpanCharola/Photorealistic-Floral-Synthesis-A-DCGAN-Flower-Image-Generator"
    },
     {
        id: 3, // ID remains 3, content is updated
        title: "Embrace Thoughts: Blog Website", // NEW TITLE
        role: "Next.js & Content Management", // NEW ROLE
        description: "A highly performant, server-rendered blog platform built on Next.js. Focuses on clean architecture, optimized routing, and SEO best practices to deliver fast, engaging technical content.", // NEW DESCRIPTION
        techStack: ["Next.js", "React.js", "Tailwind CSS", "PostgreSQL"], // NEW TECH STACK
        image: "/images/projects/blog.png", // Image path remains, assuming it's the blog screenshot
        github: "https://github.com/ArpanCharola/Embrace_Thoughts"

    }
];
