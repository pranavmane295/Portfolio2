'use client';

import { useEffect, useRef, useState } from 'react';

export default function Projects() {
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

  const projects = [
    {
      title: 'UniTrade',
      subtitle: 'Full Stack Peer-to-Peer Marketplace',
      description: 'Designed and developed a comprehensive marketplace platform enabling students to exchange items sustainably. Built with modern tech stack featuring Next.js 14 and PostgreSQL.',
      features: [
        'Authentication & user management',
        'Item listing with search/filter',
        'Real-time messaging system',
        'Admin moderation dashboard',
        'RESTful API with optimized queries'
      ],
      tech: ['Next.js 14', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'ShadCN'],
      link: '#',
      github: 'https://github.com/pranavmane295',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'Enterprise Field Service',
      subtitle: 'Dynamics 365 Testing Project',
      description: 'Comprehensive testing project for Microsoft Dynamics 365 Field Service workflows and integrations. Focused on quality assurance and automation.',
      features: [
        'End-to-end functional testing',
        'SAP-Dynamics integration tests',
        'Power Automate workflow validation',
        'Automated test script development',
        'Detailed defect documentation'
      ],
      tech: ['Dynamics 365', 'Power Automate', 'Azure DevOps', 'Selenium'],
      link: '#',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'VPN Landing Page',
      subtitle: 'Modern Web Design',
      description: 'Conceptualized and designed a sleek, user-friendly landing page for a VPN service with focus on conversion optimization and intuitive UX.',
      features: [
        'Responsive design',
        'Smooth animations',
        'Call-to-action optimization',
        'Cross-browser compatibility',
        'Performance optimized'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
      link: 'https://pranavmane295.github.io/Landing_Page/',
      github: 'https://github.com/pranavmane295/Landing_Page',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'Temperature Converter',
      subtitle: 'Mobile-First Web App',
      description: 'User-friendly temperature converter application with instant conversion between Celsius, Fahrenheit, and Kelvin. Built with vanilla JavaScript.',
      features: [
        'Real-time conversion',
        'Clean UI/UX',
        'Mobile responsive',
        'Multiple unit support',
        'Keyboard shortcuts'
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://pranavmane295.github.io/Temp_Converter/',
      github: 'https://github.com/pranavmane295/Temp_Converter',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'reveal' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-neon-purple mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent work spanning full-stack development, QA automation, and web design
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`group ${isVisible ? 'reveal' : 'opacity-0'}`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="glass-card p-8 h-full hover:border-cyber-blue transition-all duration-300 relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-cyber-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neon-purple font-semibold">{project.subtitle}</p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                        <span className="text-cyber-blue mt-0.5">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded text-cyber-blue text-xs font-display"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.link && (
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-cyber-blue hover:text-white transition-colors group"
                      >
                        <span className="font-display text-sm">View Project</span>
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    )}
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                      >
                        <span className="font-display text-sm">GitHub</span>
                        <span>→</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
