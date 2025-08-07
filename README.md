# 🚀 React Modern Template

A beautiful, modern React template built with cutting-edge web technologies. This template provides a solid foundation for building stunning web applications with smooth animations, glass morphism effects, and a responsive design.

![React](https://img.shields.io/badge/React-19.1.1-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.0-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.0-cyan?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.23.12-pink?logo=framer)

## ✨ Features

- **⚡ Lightning Fast**: Powered by Vite for instant development server and optimized builds
- **🎨 Beautiful UI**: Glass morphism effects with animated gradient backgrounds
- **📱 Fully Responsive**: Mobile-first design that works on all devices
- **🌈 Smooth Animations**: Framer Motion integration for buttery smooth interactions
- **🎯 Modern React**: Built with React 19 and modern hooks
- **🛠️ Developer Experience**: Path aliases, hot reload, and optimized build process
- **🎭 Custom Animations**: Floating elements, shimmer effects, and gradient animations
- **📦 Production Ready**: Optimized build configuration and best practices

## 🏗️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 12
- **Utilities**: clsx, tailwind-merge
- **Development**: ESLint, PostCSS, Autoprefixer

## 🚀 Quick Start

1. **Clone or download this template**
   ```bash
   git clone <your-repo-url>
   cd react-modern-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors & Themes
The template uses a beautiful gradient color scheme. You can customize colors in:
- `tailwind.config.js` - Extend theme colors
- `src/styles.css` - CSS custom properties

### Animations
Custom animations are defined in:
- `tailwind.config.js` - Keyframes and animation utilities
- `src/styles.css` - Additional animation classes

### Components
The template includes reusable components:
- `SampleButton` - Various button styles with animations
- `FloatingOrb` - Animated background elements
- Glass morphism utility classes

## 📁 Project Structure

```
src/
├── lib/
│   └── utils.js          # Utility functions (cn, debounce, etc.)
├── App.jsx               # Main application component
├── main.jsx              # Application entry point
└── styles.css            # Global styles and Tailwind imports

public/                   # Static assets
├── vite.svg             # Vite logo

Configuration files:
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── jsconfig.json        # JavaScript configuration
└── package.json         # Dependencies and scripts
```

## 🎯 Key Features Explained

### Glass Morphism
Beautiful glass effects using CSS backdrop-filter and custom utility classes:
```jsx
<div className="glass-card">
  Your content here
</div>
```

### Path Aliases
Import from `src` using the `@` alias:
```jsx
import { cn } from '@/lib/utils'
```

### Custom Animations
Pre-built animations for common use cases:
- `animate-float` - Floating animation
- `animate-shimmer` - Shimmer effect
- `animate-pulse-glow` - Glowing pulse
- `animate-gradient-x/y/xy` - Gradient animations

### Responsive Design
Mobile-first approach with Tailwind's responsive utilities:
```jsx
<div className="text-lg md:text-xl lg:text-2xl">
  Responsive text
</div>
```

## 🛠️ Development Tips

### Adding New Components
1. Create component files in `src/components/`
2. Use the `cn()` utility for className merging
3. Leverage Framer Motion for animations
4. Follow the glass morphism design pattern

### Styling Guidelines
- Use Tailwind utilities first
- Create custom CSS classes in `styles.css` when needed
- Maintain consistent spacing and color schemes
- Test on multiple screen sizes

### Performance
- Components are optimized for React 19
- Vite provides fast HMR and optimized builds
- Images and assets are automatically optimized
- CSS is purged in production builds

## 🌟 Inspiration & Credits

This template draws inspiration from modern web design trends:
- Glass morphism and neumorphism
- Gradient backgrounds and animations
- Micro-interactions and smooth transitions
- Clean, minimalist layouts

## 📄 License

MIT License - feel free to use this template for personal and commercial projects.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

**Happy coding!** 🎉

Built with ❤️ for the React community.