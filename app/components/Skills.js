'use client';

import { useEffect, useRef, useState } from 'react';

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setAnimatedSkills(true), 300);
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

  const skillCategories = [
    {
      title: 'Programming',
      icon: '💻',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'C++', level: 75 },
      ]
    },
    {
      title: 'QA & Testing',
      icon: '🔍',
      skills: [
        { name: 'Selenium', level: 90 },
        { name: 'Postman/API Testing', level: 85 },
        { name: 'Automation Frameworks', level: 85 },
        { name: 'Functional Testing', level: 90 },
      ]
    },
    {
      title: 'Cloud & SaaS',
      icon: '☁️',
      skills: [
        { name: 'Microsoft Dynamics 365', level: 85 },
        { name: 'Salesforce', level: 75 },
        { name: 'Azure DevOps', level: 80 },
        { name: 'Power Automate', level: 80 },
      ]
    },
    {
      title: 'Data & Tools',
      icon: '🛠️',
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 75 },
        { name: 'Git/GitHub', level: 90 },
        { name: 'Jira/ALM', level: 85 },
      ]
    }
  ];

  const certifications = [
    'Microsoft Power Platform Functional Consultant',
    'Salesforce Administrator (FQV)',
    'Microsoft Azure AI Fundamentals (AI-900)',
    'Postman API Fundamentals Student Expert',
    'Accenture Development & Advanced Engineering',
    'EC-Council Ethical Hacking Essentials'
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'reveal' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Technical Toolbox
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-neon-purple mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Specialized in building scalable SaaS solutions and maintaining high-quality engineering standards
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, catIndex) => (
            <div 
              key={catIndex}
              className={`glass-card p-8 ${isVisible ? 'reveal' : 'opacity-0'}`}
              style={{animationDelay: `${catIndex * 0.1}s`}}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">{category.icon}</span>
                <h3 className="text-2xl font-display font-bold gradient-text">
                  {category.title}
                </h3>
              </div>

              {/* Skills with progress bars */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-body">{skill.name}</span>
                      <span className="text-cyber-blue font-display font-bold">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{
                          width: animatedSkills ? `${skill.level}%` : '0%',
                          transitionDelay: `${(catIndex * 0.1) + (skillIndex * 0.1)}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className={`glass-card p-8 ${isVisible ? 'reveal' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
          <div className="text-center mb-8">
            <h3 className="text-3xl font-display font-bold gradient-text mb-2">
              Certifications & Achievements
            </h3>
            <p className="text-gray-400">Professional certifications and credentials</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-cyber-blue/5 border border-cyber-blue/20 rounded-lg p-4 hover:border-cyber-blue/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-start gap-3">
                  <span className="text-cyber-blue text-xl mt-1">🏆</span>
                  <span className="text-gray-300 text-sm leading-relaxed">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download Resume CTA */}
        <div className={`text-center mt-12 ${isVisible ? 'reveal' : 'opacity-0'}`} style={{animationDelay: '0.8s'}}>
          <a 
            href="/resume.pdf" 
            download
            className="neon-button inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Full Resume
          </a>
        </div>
      </div>
    </section>
  );
}
