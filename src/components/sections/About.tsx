import React from "react";

const About = () => {
  // Tailwind classes for metric cards (enhanced styling)
  const metricCardClass =
    "p-8 border border-gray-200 rounded-2xl shadow-lg bg-white transition-transform duration-300 hover:scale-105 hover:shadow-2xl text-center";

  return (
    <section
      id="about"
      className="min-h-screen py-28 px-6 sm:px-12 lg:px-24 flex items-center justify-center bg-[#F4F2EE] text-[#1A1A1A]"
    >
      <div className="w-full max-w-7xl">
        {/* Section Headline */}
        <h2 className="text-5xl sm:text-6xl font-extrabold text-black mb-16 text-center tracking-tight">
          The Builder. <span className="text-red-600">The Developer.</span>
        </h2>

        <div className="flex flex-col lg:flex-row lg:space-x-20 items-start">
          {/* Left Side: Narrative Bio */}
          <div className="lg:w-2/3 mb-16 lg:mb-0">
            <h3 className="text-3xl font-bold mb-6 text-gray-800">
              Arpan Charola&apos;s Journey
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed border-l-4 border-black pl-6 italic">
              &quot;I am a dedicated{' '}
              <span className="font-bold not-italic">Final-Year IT student</span>{' '}
              at Marwadi University, driven by a passion for creating impactful
              software. My focus is on{' '}
              <span className="text-red-600 font-bold not-italic">
                Full-Stack Development
              </span>{' '}
              and integrating{' '}
              <span className="text-red-600 font-bold not-italic">AI/ML</span>{' '}
              concepts to solve real-world problems. I am committed to
              continuously learning and sharply honing my skills to deliver
              genuine technical value.&quot;
            </p>
          </div>

          {/* Right Side: Key Metrics */}
          <div className="lg:w-1/3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8">
            {/* Metric 1 */}
            <div className={metricCardClass}>
              <p className="text-6xl font-extrabold text-black mb-2">10+</p>
              <p className="text-sm uppercase tracking-wider text-gray-600">
                Real-World Projects Completed
              </p>
            </div>

            {/* Metric 2 */}
            <div className={metricCardClass}>
              <p className="text-6xl font-extrabold text-black mb-2">100+</p>
              <p className="text-sm uppercase tracking-wider text-gray-600">
                DSA Questions Solved
              </p>
            </div>

            {/* Metric 3 */}
            <div className={metricCardClass}>
              <p className="text-6xl font-extrabold text-black mb-2">8.09</p>
              <p className="text-sm uppercase tracking-wider text-gray-600">
                CGPA in B.Tech IT
              </p>
            </div>
          </div>
        </div>
      </div>
        {/* Decorative Accent Line */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#e50914] to-transparent"></div>
    </section>
  );
};

export default About;