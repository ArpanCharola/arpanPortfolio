import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react'; 

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    // Social Links (Using the same array as the Contact component for consistency)
    const socialLinks = [
        { icon: Github, href: 'https://github.com/ArpanCharola', title: 'GitHub' },
        { icon: Linkedin, href: 'http://www.linkedin.com/in/tech-arpan-charola', title: 'LinkedIn' },
        { icon: Mail, href: 'mailto:arpantech1130@gmail.com', title: 'Email' },
    ];

    return (
        // Footer maintains the light background and uses padding for a clean separation
        <footer className="bg-[#F4F2EE] border-t border-gray-300 py-10 px-6">
            <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-700 text-sm">
                
                {/* Copyright and Design Note */}
                <div className="text-center md:text-left mb-4 md:mb-0">
                    <p>&copy; {currentYear} Arpan Charola. All rights reserved.</p>
                    <p className="mt-1 text-xs text-gray-500">
                        Design inspired by high-contrast minimalism. Coded with Next.js & GSAP.
                    </p>
                </div>

                {/* Social and Quick Links */}
                <div className="flex items-center space-x-6">
                    {/* Social Icons */}
                    {socialLinks.map((link) => (
                        <a 
                            key={link.title} 
                            href={link.href} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            aria-label={`Link to ${link.title}`}
                            className="text-gray-700 hover:text-black transition-colors duration-200"
                        >
                            <link.icon className="w-5 h-5" />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;