'use client';

import { useEffect, useRef, useState } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'reveal' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-neon-purple mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className={`relative ${isVisible ? 'reveal' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
            <div className="relative group">
              {/* Glowing border effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-blue to-neon-purple rounded-2xl blur opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative rounded-2xl overflow-hidden border-2 border-cyber-blue/30">
                <img 
                  src="Profile.jpg" 
                  alt="Pranav Mane"
                  className="w-full h-auto hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className={`space-y-6 ${isVisible ? 'reveal' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
            <div className="font-display text-cyber-blue text-xl mb-4">
              Software Quality Engineer | AI Enthusiast
            </div>
            
            <p className="text-gray-300 leading-relaxed text-lg">
              I bring a dynamic blend of proficiency in <span className="text-cyber-blue font-semibold">enterprise SaaS testing</span>, 
              <span className="text-neon-purple font-semibold"> AI/LLM tool development</span>, and 
              <span className="text-cyber-blue font-semibold"> test automation</span> to deliver high-quality software solutions.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg">
              Currently working at <span className="gradient-text font-semibold">Deloitte USI</span>, where I specialize in 
              Microsoft Dynamics 365 Field Service applications, focusing on enterprise-scale SaaS stability, root cause analysis, 
              and comprehensive testing strategies.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg">
              I'm committed to staying at the forefront of web development and QA trends, infusing each project with 
              creativity, innovation, and a relentless pursuit of quality.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text">1+</div>
                <div className="text-sm text-gray-400 mt-1">Years Experience</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text">10+</div>
                <div className="text-sm text-gray-400 mt-1">Projects Done</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold gradient-text">6+</div>
                <div className="text-sm text-gray-400 mt-1">Certifications</div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a 
                href="https://www.linkedin.com/in/pranav-mane001/" 
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button inline-block"
              >
                View LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
