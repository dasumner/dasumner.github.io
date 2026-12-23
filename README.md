# Dave's Portfolio - Executive Technology Leadership

A distinctive Gatsby-powered portfolio website showcasing executive technology leadership, DevOps expertise, and mission-driven initiatives.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Git installed
- GitHub account

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/[your-username]/dasumner.github.io.git
cd dasumner.github.io
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run develop
```

Your site is now running at `http://localhost:8000`

## 📦 Deployment to GitHub Pages

### GitHub Pages (automatic)

Every push to `main` runs `.github/workflows/gatsby.yml`, which builds the site and deploys it to GitHub Pages. You can also start it by hand from the repository's Actions tab.

In Settings → Pages, Source must be set to "GitHub Actions".

### Alternative: Deploy to Netlify

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/[your-username]/dasumner.github.io.git
git push -u origin main
```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub and select your repository
   - Build command: `gatsby build`
   - Publish directory: `public`
   - Click "Deploy site"

## 🎨 Customization

### Update Personal Information

Edit `src/pages/index.js` to update:
- Professional summary
- Metrics and achievements
- Expertise areas
- Current work projects
- Contact information

### Styling

The site uses a distinctive industrial aesthetic with:
- Custom CSS in `src/styles/global.css`
- CSS Variables for easy theming
- Responsive design for all devices

### Colors

Update the color scheme in `src/styles/global.css`:
```css
:root {
  --color-dark: #0A0E1A;
  --color-accent: #FF5E5B;
  --color-secondary: #23C0B5;
  /* ... */
}
```

## 🛠 Technical Stack

- **Framework**: Gatsby 5
- **Language**: JavaScript (ES6+)
- **Styling**: Custom CSS with CSS Variables
- **Typography**: Archivo & Fira Code fonts
- **Animations**: CSS animations and transitions
- **Deployment**: GitHub Pages / Netlify

## 📱 Features

- ✅ Fully responsive design
- ✅ Smooth scrolling navigation
- ✅ Animated sections on scroll
- ✅ Performance optimized
- ✅ SEO ready with React Helmet
- ✅ Print-friendly styles
- ✅ Distinctive industrial aesthetic

## 🔧 Configuration

### Site Metadata

Update `gatsby-config.js`:
```javascript
siteMetadata: {
  title: `Your Name - Title`,
  description: `Your description`,
  author: `Your Name`,
  siteUrl: `https://your-site.com`
}
```

### Custom Domain

For GitHub Pages with custom domain:
1. Add a `static/CNAME` file with your domain
2. Configure DNS settings with your domain provider

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💡 Tips

- Keep content concise and impactful
- Update metrics regularly
- Use real project examples
- Include quantifiable achievements
- Link to live projects when possible

---

Built with Gatsby and deployed with ❤️
