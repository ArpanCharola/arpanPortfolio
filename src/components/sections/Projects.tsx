import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';
import { projectData } from '@/data/project'; 

// Register ScrollTrigger, as it's a plugin
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const Projects = () => {
    // Refs for GSAP logic
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    
    // FIX: Explicitly type the ref to be an array of HTMLDivElements or nulls
    const projectsRef = useRef<(HTMLDivElement | null)[]>([]); 

    useEffect(() => {
        // Ensure all refs exist before running GSAP setup
        if (!sectionRef.current || !trackRef.current) return;
        
        const trackElement = trackRef.current as HTMLElement;
        
        // Calculate the total horizontal distance to scroll
        const scrollWidth = trackElement.scrollWidth - window.innerWidth;

        // Initialize ScrollTrigger for the horizontal scroll pin
        ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top", 
            end: () => `+=${scrollWidth}`,
            pin: true, 
            scrub: 1, 
            animation: gsap.to(trackRef.current, {
                x: -scrollWidth, 
                ease: "none"
            }),
            // markers: true, // Uncomment for debugging position
        });

        // Cleanup: Kill ScrollTriggers when component unmounts
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        // The container that holds the pin and controls the overall scroll height
        <section ref={sectionRef} id="projects" className="relative h-screen bg-[#F4F2EE] overflow-hidden">
            
            <div className="flex h-full items-center">
                
                {/* Scroll Track: This element moves horizontally */}
                <div ref={trackRef} className="flex h-full">
                    
                    {projectData.map((project, index) => (
                        // Each Project Panel: Full viewport width and height
                        <div 
                            key={project.id} 
                            // FIX: Use a code block ({}) for the ref callback to enforce a void return type.
                            ref={el => { projectsRef.current[index] = el; }}
                            className="w-screen h-full flex flex-col md:flex-row items-center justify-center flex-shrink-0 p-8 lg:p-16 border-r border-gray-300"
                            style={{ backgroundColor: '#F4F2EE' }} // Ensure consistent background
                        >
                            {/* Left Side: Project Details */}
                            <div className="md:w-1/2 p-6">
                                <span className="text-sm uppercase tracking-widest text-gray-500 mb-2 block">{project.role}</span>
                                <h3 className="text-4xl lg:text-5xl font-extrabold text-black mb-6 tracking-tight">{project.title}</h3>
                                
                                {/* Description */}
                                <p className="text-lg text-gray-700 leading-relaxed mb-8">{project.description}</p>
                                
                                {/* Tech Stack Tags */}
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.techStack.map(tech => (
                                        <span key={tech} className="px-3 py-1 bg-gray-200 text-gray-800 text-sm rounded-full font-medium">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                
                                {/* Action Button */}
                                <a 
                                    href={project.github} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex px-8 py-3 bg-black text-white text-lg font-medium rounded-full tracking-wider hover:bg-gray-700 transition-colors duration-300 shadow-md"
                                >
                                    View Code &rarr;
                                </a>
                            </div>

                            {/* Right Side: Image/Screenshot */}
                            <div className="md:w-1/2 flex items-center justify-center p-6">
                                <div className="max-w-xl border border-gray-400 shadow-xl overflow-hidden">
                                    <Image 
                                        src={project.image} 
                                        alt={project.title} 
                                        width={1200} 
                                        height={800} 
                                        layout="responsive"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;