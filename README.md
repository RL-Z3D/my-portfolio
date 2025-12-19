# Modern Personal Portfolio Website

A beautiful, modern, and fully responsive personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design** - Clean, professional, and visually appealing UI
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Built with Next.js for optimal performance
- 🎭 **Smooth Animations** - Beautiful animations using Framer Motion
- 🔍 **SEO Optimized** - Built-in SEO best practices
- 🎯 **Easy Customization** - Simple configuration file for all your data

## Sections

- **Hero** - Eye-catching introduction with animated background
- **About** - Personal information and statistics
- **Skills** - Technical skills and technologies
- **Experience** - Work experience timeline
- **Projects** - Featured and other projects showcase
- **Education** - Educational background and certifications
- **Contact** - Contact form and social links

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Customize your portfolio data in `config/portfolio.ts`

4. Run the development server:

```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

All your portfolio data is stored in `config/portfolio.ts`. Simply edit this file with your information:

- Personal information (name, title, bio, contact)
- Social media links
- Skills and technologies
- Work experience
- Projects
- Education and certifications

### Adding Images

1. Create a `public` folder in the root directory
2. Add your images:
   - `public/avatar.jpg` - Your profile picture
   - `public/resume.pdf` - Your resume PDF
   - `public/projects/` - Project images

### Styling

The website uses Tailwind CSS. You can customize colors, fonts, and other styles in:
- `tailwind.config.ts` - Theme configuration
- `app/globals.css` - Global styles

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This portfolio can be easily deployed to:

- **Vercel** (Recommended) - Just connect your GitHub repository
- **Netlify** - Drag and drop the build folder
- **Any static hosting** - Export as static site

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library

## License

This project is open source and available under the MIT License.

## Support

If you have any questions or need help customizing your portfolio, feel free to open an issue or reach out!

---

Made with ❤️ using Next.js and Tailwind CSS


