import React from 'react';

const Nav = () => {
    // Define links to the IDs of your sections
    const links = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        // Position the nav bar absolutely at the top of the viewport
        <header className="fixed top-0 left-0 w-full z-50 bg-[#F4F2EE] px-6 py-4 border-b border-gray-300 hidden sm:block">
            <div className="max-w-7xl mx-auto flex justify-between items-center text-sm font-medium uppercase tracking-wider text-gray-800">
                
                {/* Logo/Brand (Software Developer) */}
                <span className="text-black font-semibold">
                    SOFTWARE DEVELOPER
                </span>

                {/* Navigation Links */}
                <nav>
                    <div className="flex space-x-6 text-gray-700">
                        {links.map(link => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                className="hover:text-black transition-colors duration-200"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Nav;