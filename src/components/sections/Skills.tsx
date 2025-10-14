import React, { useEffect, useRef } from 'react';
// FIX: Use namespace import for GSAP and standard path for ScrollTrigger
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { groupedSkills } from '@/data/skills'; 
import Image from 'next/image';

if (typeof window !== 'undefined') {
    (gsap as any).registerPlugin(ScrollTrigger);
}

const Skills = () => {
    const sectionRef = useRef(null);
    const groupRefs = useRef<(HTMLDivElement | null)[]>([]);
    
    const skillGroupsArray = Object.entries(groupedSkills);

    useEffect(() => {
        if (!sectionRef.current) return;

        // Animate each skill group container into view with a cascade effect
        groupRefs.current.forEach((el, index) => {
            if (el) {
                // FIX: gsap.fromTo is now correctly recognized
                (gsap as any).fromTo(el, 
                    { opacity: 0, y: 30 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        duration: 0.7, 
                        delay: index * 0.1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%", 
                            toggleActions: "play none none none",
                            once: true,
                        }
                    }
                );
            }
        });

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
        };
    }, []);

    // Outer card styling (dark background)
    const groupCardClass = "p-6 border border-gray-700 rounded-lg shadow-xl bg-white transition-shadow duration-300 hover:shadow-2xl";
    const isSpecialGroup = (title: string) => title.includes("AI/ML") || title.includes("Fullstack");

    return (
        // Section background is black
        <section ref={sectionRef} id="skills" className="py-20 px-6 bg-[#1A1A1A] text-white">
            <div className="w-full max-w-7xl mx-auto">
                
                {/* Section Title */}
                <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-14 text-center tracking-tight">
                    My Technical Arsenal
                </h2>

                {/* Skills Group Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                    {skillGroupsArray.map(([groupTitle, skills], index) => (
                        <div 
                            key={groupTitle} 
                            ref={el => { groupRefs.current[index] = el; }}
                            className={`${groupCardClass} opacity-0`} // Starts invisible for animation
                        >
                            {/* Group Title - Now black text */}
                            <h3 className={`text-2xl font-bold mb-6 border-b border-gray-200 pb-2 ${isSpecialGroup(groupTitle) ? 'text-red-600' : 'text-black'}`}>
                                {groupTitle}
                            </h3>
                            
                            {/* Icon Grid (Inner background is now the card's white background) */}
                            <div className="grid grid-cols-4 sm:grid-cols-5 gap-y-6 gap-x-2">
                                {skills.map(skill => (
                                    <div 
                                        key={skill.name} 
                                        className="flex flex-col items-center justify-start text-center group 
                                                   p-2 rounded-md transition-all duration-300 transform hover:scale-[1.05] hover:shadow-lg" 
                                    >
                                        
                                        {/* Icon/Vector */}
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 mb-1">
                                            <Image 
                                                src={skill.iconPath} 
                                                alt={`${skill.name} Icon`} 
                                                width={56} 
                                                height={56} 
                                            />
                                        </div>

                                        {/* Skill Name - Dark text on white background */}
                                        <span className="text-xs mt-1 text-gray-700 font-medium whitespace-nowrap">
                                            {skill.name.split(' ')[0]} 
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;