'use client';

import { useEffect, useRef, useState } from 'react';

export default function Experience() {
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

  const experiences = [
    {
      period: 'June 2025 – Present',
      role: 'Software Engineering Analyst',
      company: 'Deloitte USI',
      location: 'Pune, India',
      description: 'Specialized in Microsoft Dynamics 365 Field Service applications, focusing on enterprise-scale SaaS stability and automation.',
      highlights: [
        'Developed and tested enterprise SaaS workflows within Microsoft Dynamics 365 Field Service',
        'Performed root cause analysis on production issues by analyzing logs and debugging CRM workflows',
        'Created automation scripts using Selenium and JavaScript, reducing manual testing effort by 30%',
        'Designed and executed comprehensive test plans for functional, integration, and regression testing',
        'Collaborated with cross-functional teams in Agile sprints using Azure DevOps and Jira',
      ],
      tech: ['Dynamics 365', 'Selenium', 'JavaScript', 'Azure DevOps', 'Power Automate']
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'reveal' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-neon-purple mx-auto"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyber-blue to-neon-purple"></div>

          {experiences.map((exp, index) => (
            <div 
              key={index}
              className={`mb-12 ${isVisible ? 'reveal' : 'opacity-0'}`}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Content */}
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="glass-card p-8 hover:border-cyber-blue transition-all duration-300">
                    {/* Period */}
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-cyber-blue/20 to-neon-purple/20 rounded-full mb-4">
                      <span className="text-cyber-blue font-display text-sm">{exp.period}</span>
                    </div>

                    {/* Role & Company */}
                    <h3 className="text-2xl font-display font-bold text-white mb-2">
                      {exp.role}
                    </h3>
                    <h4 className="text-xl text-neon-purple font-semibold mb-2">
                      {exp.company}
                    </h4>
                    <p className="text-gray-400 mb-4">{exp.location}</p>

                    {/* Description */}
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-3 text-left">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-300">
                          <span className="text-cyber-blue mt-1">▹</span>
                          <span className="text-sm leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mt-6 justify-start md:justify-end">
                      {exp.tech.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded-full text-cyber-blue text-xs font-display"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex w-6 h-6 rounded-full bg-gradient-to-r from-cyber-blue to-neon-purple border-4 border-dark-bg z-10 flex-shrink-0"></div>

                {/* Empty space for alternating layout */}
                <div className="md:w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
