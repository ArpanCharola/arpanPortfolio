import React, { useEffect, useRef } from 'react';
// FIX: Using your requested imports (casting is removed for cleaner code)
import gsap from 'gsap'; 
import { ScrollTrigger } from 'gsap/all'; 
import Image from 'next/image';
import { projectData } from '@/data/project'; 

// Register ScrollTrigger. This should run only once.
if (typeof window !== 'undefined') {
    (gsap as any).registerPlugin(ScrollTrigger);
}

const Projects = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const projectsRef = useRef<(HTMLDivElement | null)[]>([]); 

    useEffect(() => {
        if (!sectionRef.current || !trackRef.current) return;
        
        const trackElement = trackRef.current as HTMLElement;
        const scrollWidth = trackElement.scrollWidth - window.innerWidth;

        // Initialize ScrollTrigger for the horizontal scroll pin
        ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top", 
            end: () => `+=${scrollWidth}`, 
            pin: true, // This is essential for the horizontal scroll effect
            scrub: 1, 
            animation: (gsap as any).to(trackRef.current, {
                x: -scrollWidth, 
                ease: "none"
            }),
        });

        return () => {
            ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
        };
    }, []);

    return (
        // FIX 1: Must be h-screen exactly for pin:true to work flawlessly
        <section ref={sectionRef} id="projects" className="relative h-screen bg-[#1A1A1A] text-white overflow-hidden">
            
            <div className="flex h-full items-center">
                
                <div ref={trackRef} className="flex h-full">
                    
                    {projectData.map((project, index) => (
                        <div 
                            key={project.id} 
                            ref={el => { projectsRef.current[index] = el; }}
                            // FIX 2: Reduced vertical padding (p-10 instead of p-16) to ensure fit
                            className="w-screen h-full flex flex-col md:flex-row items-center justify-center flex-shrink-0 p-10 lg:p-14 border-r border-neutral-800 bg-[#1A1A1A] text-white"
                        >
                            {/* Left Side: Project Details */}
                            <div className="md:w-1/2 p-4"> {/* Reduced inner padding */}
                                <span className="text-sm uppercase tracking-widest text-gray-400 mb-1 block">{project.role}</span>
                                <h3 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">{project.title}</h3>
                                <p className="text-base text-gray-300 leading-relaxed mb-6">{project.description}</p> {/* Reduced font size to fit */}
                                
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.techStack.map(tech => (
                                        <span key={tech} className="px-3 py-1 bg-white text-black text-sm rounded-full font-medium">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                
                                <a 
                                    href={project.github} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex px-8 py-3 bg-white text-black text-lg font-medium rounded-full tracking-wider hover:bg-gray-200 transition-colors duration-300 shadow-md"
                                >
                                    View Code &rarr;
                                </a>
                            </div>

                            {/* Right Side: Image/Screenshot (using native <img> for absolute size control) */}
                            <div className="md:w-1/2 flex items-center justify-center p-4"> {/* Reduced inner padding */}
                                <div className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden shadow-2xl ring-2 ring-neutral-700 hover:scale-105 transition-transform duration-700 ease-out">
                                    
                                    {/* FIX 3: Using simple <img> for better control and original aspect ratio */}
                                    {/* The original image will not be resized by Next.js */}
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        // Set dimensions using CSS classes for full control
                                        className="w-full h-full object-cover rounded-2xl"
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