# Pranav Mane - Portfolio Website

A modern, tech-focused portfolio built with Next.js 14 and Tailwind CSS, featuring stunning animations, glassmorphism effects, and a cyberpunk aesthetic.

## ✨ Features

- **Modern Tech Stack**: Built with Next.js 14, React 18, and Tailwind CSS
- **Stunning Animations**: Custom CSS animations and smooth transitions throughout
- **Glassmorphism Design**: Modern glass-card effects with backdrop blur
- **Responsive Layout**: Fully responsive design that works on all devices
- **Interactive Elements**: 
  - Typing effect in hero section
  - Animated skill progress bars
  - Smooth scroll animations
  - Custom cursor follower
  - Floating particles background
- **Sections**:
  - Hero with typing animation
  - About Me with stats
  - Work Experience timeline
  - Featured Projects showcase
  - Technical Skills with progress visualization
  - Contact form with social links
  - Professional footer

## 🎨 Design Highlights

- **Cyberpunk Aesthetic**: Neon blue and purple gradients with dark theme
- **Custom Typography**: Space Mono and JetBrains Mono fonts
- **Neon Effects**: Glowing text and button hover effects
- **Grid Background**: Subtle tech-inspired grid overlay
- **Gradient Blurs**: Atmospheric background gradients


### Installation

1. Clone or download the portfolio folder
2. Navigate to the project directory:
   ```bash
   cd portfolio-nextjs
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `out` directory.


## 🎯 Customization

### Update Personal Information

1. **Hero Section**: Edit `app/components/Hero.js`
   - Update name, roles, and description
   - Modify social links

2. **About Section**: Edit `app/components/About.js`
   - Update bio text
   - Change stats (years, projects, certifications)

3. **Experience**: Edit `app/components/Experience.js`
   - Add/modify work experiences
   - Update job descriptions and highlights

4. **Projects**: Edit `app/components/Projects.js`
   - Add your project details
   - Update project links and technologies

5. **Skills**: Edit `app/components/Skills.js`
   - Modify skill categories and levels
   - Update certifications list

6. **Contact**: Edit `app/components/Contact.js`
   - Update contact information
   - Modify form submission logic

### Color Theme

Edit `tailwind.config.js` to change colors:
```javascript
colors: {
  'cyber-blue': '#00f0ff',    // Primary accent
  'neon-purple': '#a855f7',   // Secondary accent
  'dark-bg': '#0a0a0f',       // Background
  'card-bg': '#1a1a2e',       // Card background
}
```

### Fonts

Update fonts in `app/globals.css`:
```css
@import url('your-google-fonts-url');
```

## 📦 Dependencies

- **next**: ^14.2.0
- **react**: ^18
- **react-dom**: ^18
- **tailwindcss**: ^3.4.0
- **autoprefixer**: ^10.0.1
- **postcss**: ^8

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

### Deploy to GitHub Pages

1. Update `next.config.js` with your repository base path if needed
2. Build: `npm run build`
3. Deploy the `out` folder to GitHub Pages

## 🎨 Key Features Explained

### Typing Effect
Auto-rotating roles with smooth typing and deletion animation in the hero section.

### Glassmorphism Cards
Semi-transparent cards with backdrop blur for a modern, elevated look.

### Scroll Animations
Sections fade in and slide up when they come into viewport using Intersection Observer.

### Skill Progress Bars
Animated progress bars that fill when scrolled into view.

### Neon Buttons
Glowing buttons with sweep animation effects on hover.

### Gradient Background
Animated floating gradient blurs for atmospheric depth.

## 📝 License

This portfolio template is open source and available for personal and commercial use.

## 🤝 Connect

- **Email**: pranavmane295@gmail.com
- **LinkedIn**: [linkedin.com/in/pranav-mane001](https://www.linkedin.com/in/pranav-mane001/)
- **GitHub**: [github.com/pranavmane295](https://github.com/pranavmane295)
- **Portfolio**: [pranavmane295.github.io/Portfolio](https://pranavmane295.github.io/Portfolio/)

---

Built with ♥ using Next.js 14 & Tailwind CSS
