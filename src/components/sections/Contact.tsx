import React from 'react';
import emailjs from '@emailjs/browser';
// Using the lucide-react library for clean, modern SVG icons
import { Github, Linkedin, Mail, Download } from 'lucide-react'; 

import { useState } from 'react';

const Contact = () => {
    const socialLinks = [
        { name: 'GitHub', icon: Github, href: 'https://github.com/ArpanCharola' },
        { name: 'LinkedIn', icon: Linkedin, href: 'http://www.linkedin.com/in/tech-arpan-charola' },
        { name: 'Email', icon: Mail, href: 'mailto:arpantech1130@gmail.com' },
    ];
    const resumePath = '/resume/ArpanCharolaSDE.pdf'; 
    const inputClass = "w-full p-4 border border-gray-400 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black transition-colors duration-200";

    // Form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle'|'success'|'error'|'sending'>('idle');

    // EmailJS config from environment variables
    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
                from_name: name,
                from_email: email,
                message,
            }, PUBLIC_KEY);
            setStatus('success');
            setName(''); setEmail(''); setMessage('');
        } catch (err) {
            setStatus('error');
        }
    };

    return (
        // Matches the light theme background
        <section id="contact" className="py-24 px-6 bg-[#F4F2EE] text-[#1A1A1A]">
            <div className="w-full max-w-7xl mx-auto">
                
                {/* Section Title */}
                <h2 className="text-4xl sm:text-5xl font-extrabold text-black mb-16 text-center tracking-tight">
                    Let's Build Something Great.
                </h2>

                <div className="flex flex-col lg:flex-row gap-16">
                    
                    {/* Left Side: Contact Form (Structure only) */}
                    <div className="lg:w-2/3">
                        <h3 className="text-3xl font-bold mb-8">Send a Message</h3>
                        
                        {/* Form structure - Action will be handled by JavaScript/Serverless Function */}
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <input 
                                type="text" 
                                placeholder="Your Name" 
                                className={inputClass} 
                                required 
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                            <input 
                                type="email" 
                                placeholder="Your Email" 
                                className={inputClass} 
                                required 
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                            <textarea 
                                placeholder="Your Message" 
                                rows={6} 
                                className={`${inputClass} resize-none`} 
                                required 
                                value={message}
                                onChange={e => setMessage(e.target.value)}
                            />
                            <button 
                                type="submit" 
                                className="w-full px-8 py-4 bg-black text-white text-lg font-medium rounded-full tracking-wider hover:bg-gray-700 transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
                                disabled={status === 'sending'}
                            >
                                {status === 'sending' ? 'Sending...' : 'Send Message →'}
                            </button>
                            {status === 'success' && (
                                <p className="text-green-600 font-semibold mt-2">Message sent successfully!</p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-600 font-semibold mt-2">Failed to send message. Please try again.</p>
                            )}
                        </form>
                    </div>

                    {/* Right Side: Resume and Socials */}
                    <div className="lg:w-1/3 flex flex-col space-y-12">
                        
                        {/* Download Resume Button */}
                        <div className="border border-gray-400 p-6 rounded-lg bg-white shadow-lg">
                            <h3 className="text-2xl font-bold mb-4">Need My CV&apos;?</h3>
                            <p className="text-gray-700 mb-6">
                                Download my professional résumé for a detailed overview of my experience, projects, and skills.
                            </p>
                            <a 
                                href={resumePath} 
                                download 
                                className="inline-flex w-full items-center justify-center px-8 py-3 bg-red-600 text-white font-semibold rounded-full tracking-wider hover:bg-red-700 transition-colors duration-300"
                            >
                                <Download className="w-5 h-5 mr-2" /> Download Resume (PDF)
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="border border-gray-400 p-6 rounded-lg bg-white shadow-lg">
                            <h3 className="text-2xl font-bold mb-4">Connect</h3>
                            <div className="flex flex-col space-y-4">
                                {socialLinks.map(link => (
                                    <a 
                                        key={link.name} 
                                        href={link.href} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="flex items-center text-gray-700 hover:text-black transition-colors duration-200 font-medium"
                                    >
                                        <link.icon className="w-5 h-5 mr-3 text-red-600" />
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;