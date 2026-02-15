import './globals.css'

export const metadata = {
  title: 'Pranav Mane | Software Engineer',
  description: 'Portfolio of Pranav Mane - Software Quality Engineer specializing in AI/LLM Testing, Automation, and Enterprise SaaS',
  keywords: 'Pranav Mane, Software Engineer, QA Engineer, Next.js, React, Portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Background effects */}
        <div className="bg-grid"></div>
        <div className="gradient-blur gradient-blur-1"></div>
        <div className="gradient-blur gradient-blur-2"></div>
        
        {children}
      </body>
    </html>
  )
}
