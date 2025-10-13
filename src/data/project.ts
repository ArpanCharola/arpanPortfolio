// src/data/projects.ts

export const projectData = [
    {
        id: 1,
        title: "Bharat Sanskriti: Explore Heritage of India",
        role: "Full-Stack Web App",
        description: "A deployed Full-Stack Web Application built using the MERN stack (React, Node.js, Express, MongoDB) and styled with Tailwind CSS. It features robust RESTful APIs developed in Express.js and tested via Postman to provide a dynamic interface for users to explore India's diverse culture and heritage.",
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
        image: "/images/projects/bharat_sanskriti_ss.png", // Must exist in public/images/projects/
        github: "YOUR_GITHUB_LINK_HERE" 
    },
    {
        id: 2,
        title: "Photorealistic Floral Synthesis",
        role: "AI/ML Deep Learning",
        description: "A specialized Deep Learning project that successfully implemented and trained a Deep Convolutional Generative Adversarial Network (DCGAN) model using PyTorch and Python. Focused on fine-tuning the model to improve image quality metrics such as FID and Inception Score.",
        techStack: ["Python", "Deep Learning (DCGAN)", "PyTorch", "NumPy", "Jupyter"],
        image: "/images/projects/floral_synthesis_output.png", // Must exist in public/images/projects/
        github: "YOUR_GITHUB_LINK_HERE"
    },
    {
        id: 3,
        title: "Cricket Team Management System",
        role: "Core Java/OOP Specialist",
        description: "A robust desktop application developed using Core Java and Java Swing for the graphical user interface. This project demonstrates strong Object-Oriented Programming (OOP) principles and robust data management via JDBC connectivity to a MySQL database for efficiently handling team rosters, player statistics, and match scheduling.",
        techStack: ["Java", "Java Swing", "JDBC", "MySQL", "OOP"],
        image: "/images/projects/cricket_management_ui.png", // Must exist in public/images/projects/
        github: "YOUR_GITHUB_LINK_HERE"
    }
];