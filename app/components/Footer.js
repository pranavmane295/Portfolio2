'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-cyber-blue/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold gradient-text mb-4">
              {'<PM />'}
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Building quality software solutions with passion and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-cyber-blue transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-display font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Pune, India</li>
              <li>
                <a href="mailto:pranavmane295@gmail.com" className="hover:text-cyber-blue transition-colors">
                  pranavmane295@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+918623070976" className="hover:text-cyber-blue transition-colors">
                  +91 8623070976
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyber-blue/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Pranav Mane. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <a 
              href="https://www.linkedin.com/in/pranav-mane001/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyber-blue transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/pranavmane295" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyber-blue transition-colors"
            >
              GitHub
            </a>
            <a 
              href="https://leetcode.com/u/pranavmane295/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyber-blue transition-colors"
            >
              LeetCode
            </a>
          </div>
        </div>

        {/* Made with love */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm font-display">
            Built with Next.js 14 & Tailwind CSS • Made with ♥
          </p>
        </div>
      </div>
    </footer>
  );
}
