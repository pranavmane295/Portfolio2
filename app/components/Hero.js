'use client';

import { useState, useEffect } from 'react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const roles = [
    'Software Quality Engineer',
    'AI/LLM Testing Specialist',
    'Automation Expert',
    'Full Stack Developer'
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((currentRoleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '0',
            animationDelay: `${Math.random() * 4}s`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        {/* Greeting */}
        <div className="mb-6 animate-slide-up">
          <span className="text-cyber-blue font-display text-lg">Hello, I'm</span>
        </div>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 animate-slide-up" style={{animationDelay: '0.1s'}}>
          <span className="gradient-text">PRANAV MANE</span>
        </h1>

        {/* Typing effect */}
        <div className="text-2xl md:text-4xl font-body mb-8 h-16 animate-slide-up" style={{animationDelay: '0.2s'}}>
          <span className="text-gray-300">I'm a </span>
          <span className="neon-text">{typedText}</span>
          <span className="typing-cursor text-cyber-blue">|</span>
        </div>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg leading-relaxed animate-slide-up" style={{animationDelay: '0.3s'}}>
          Specialized in enterprise SaaS testing, AI-assisted tool development, and automation. 
          Passionate about building scalable solutions and ensuring quality in every line of code.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{animationDelay: '0.4s'}}>
          <a href="#projects" className="neon-button">
            View My Work
          </a>
          <a 
            href="#contact" 
            className="px-8 py-3 border-2 border-neon-purple text-neon-purple font-display font-bold hover:bg-neon-purple hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-neon-purple/50"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-16 animate-slide-up" style={{animationDelay: '0.5s'}}>
          {[
            { name: 'GitHub', url: 'https://github.com/pranavmane295', icon: '⚡' },
            { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pranav-mane001/', icon: '💼' },
            { name: 'LeetCode', url: 'https://leetcode.com/u/pranavmane295/', icon: '🧩' },
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass-card flex items-center justify-center hover:border-cyber-blue transition-all duration-300 group"
              title={social.name}
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">{social.icon}</span>
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about">
            <svg className="w-6 h-6 text-cyber-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
