import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

const Hero = () => {
  const scrollHintRef = useRef(null);
  const availableDate = `OCT'25`;

  useEffect(() => {
    if (scrollHintRef.current) {
      gsap.to(scrollHintRef.current, {
        y: 10,
        opacity: 0.5,
        duration: 1.5,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col justify-between px-8 sm:px-12 bg-[#F4F2EE] text-[#111] overflow-hidden"
    >
      {/* Top Bar */}
      <div className="pt-8 text-sm sm:text-base font-medium uppercase tracking-wider text-gray-800">
        SOFTWARE DEVELOPER & AI/ML ENGINEER
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row justify-between items-center flex-grow">
        {/* Left Text Section */}
        <div className="flex flex-col justify-center space-y-8 max-w-xl">
          <h1 className="text-[4rem] sm:text-[7rem] lg:text-[8rem] xl:text-[10rem] font-extrabold uppercase leading-[0.9] tracking-tighter text-[#000] select-none">
            Arpan <span className="text-red-600">Charola</span>
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed">
            Open to job opportunities worldwide. Passionate about building
            polished, intuitive, and thoughtful digital experiences that
            leave a mark.
          </p>

          <button className="w-fit px-8 py-3 bg-[#000] text-white text-lg font-medium rounded-full tracking-wide hover:bg-[#e50914] transition-all duration-300 shadow-md flex items-center gap-2">
            CONTACT <span className="ml-2 text-2xl">&rarr;</span>
          </button>
        </div>

        {/* Right Visual Section (Full image, ratio preserved, color kept) */}
        <div className="relative mt-10 lg:mt-0 flex justify-center items-center w-full lg:w-[45%]">
          <div className="mt-12 md:mt-0 md:ml-12 flex justify-center md:justify-end">
        <img
          src="/images/image.png" // Replace with your actual image path
          alt="Target with red darts"
          className="w-[420px] md:w-[480px] h-auto object-contain rounded-lg shadow-xl"
        />
      </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end pb-6">
        {/* Scroll Hint */}
        <div className="flex items-center text-gray-500 font-medium uppercase tracking-widest text-sm">
          <span ref={scrollHintRef} className="flex items-center gap-2">
            <span className="h-3 w-3 border-l border-b border-gray-500 rotate-45"></span>
            Scroll
          </span>
        </div>

        {/* Availability */}
        <div className="text-right">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">
            Available for work
          </p>
          <p className="text-3xl sm:text-4xl font-black text-black">
            {availableDate}
          </p>
        </div>
      </div>

      {/* Decorative Accent Line */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#e50914] to-transparent"></div>
    </section>
  );
};

export default Hero;
