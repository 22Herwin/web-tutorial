# React + TypeScript + Tailwind CSS v4 Setup Guide

An interactive, step-by-step guide to help you set up a modern, production-ready React project with TypeScript and Tailwind CSS v4.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)

## 📖 Overview

This project provides an interactive web-based tutorial that walks you through setting up a React application with:

- **React 19** - The latest version of the popular UI library
- **TypeScript** - For type-safe JavaScript development
- **Tailwind CSS v4** - The utility-first CSS framework (latest version)
- **Vite** - Fast build tool and dev server

No boilerplate templates - just pure configuration from scratch!

## ✨ Features

- **Interactive Steps** - Navigate through 7 detailed setup steps
- **Copy-to-Clipboard** - Easily copy commands and code snippets
- **Progress Tracking** - Mark steps as complete and track your progress
- **Responsive Design** - Works on desktop and mobile devices
- **Component-Based Architecture** - Modular HTML components for easy maintenance
- **Smooth Navigation** - Step-by-step pager with keyboard-friendly controls

## 🚀 Quick Start

Simply open `index.html` in your web browser to start the guide:

```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use a local server (recommended)
npx serve .
# or
python -m http.server 8000
```

Then navigate to `http://localhost:8000` (or the port shown).

## 📁 Project Structure

```
├── index.html          # Main HTML file with step containers
├── script.js           # Interactive functionality (pager, clipboard, progress)
├── style.css           # Custom styles
├── components/         # Reusable HTML components
│   ├── header.html     # Navigation header
│   ├── hero.html       # Hero section with tech badges
│   ├── nav.html        # Step navigation links
│   ├── steps-1-3.html  # Setup steps 1-3
│   ├── steps-4-5.html  # Setup steps 4-5
│   ├── steps-6-7.html  # Setup steps 6-7
│   ├── summary.html    # Summary section
│   └── footer.html     # Footer component
└── README.md           # This file
```

## 🎯 What You'll Learn

1. **Project Initialization** - Setting up Vite with React and TypeScript
2. **Tailwind CSS v4 Setup** - Installing and configuring the latest Tailwind
3. **Project Structure** - Organizing your files for scalability
4. **Component Creation** - Building reusable React components
5. **Styling** - Applying Tailwind utilities effectively
6. **TypeScript Integration** - Adding types to your components
7. **Build & Deploy** - Preparing for production

## 🛠️ Technical Details

### JavaScript Features Used

- **Clipboard API** - For copying code snippets
- **Fetch API** - Loading HTML components dynamically
- **DOM Manipulation** - Interactive step navigation
- **Event Handling** - Button clicks, smooth scrolling
- **Local State Management** - Progress tracking

### Component System

The project uses a simple component loading system:

```javascript
// Components are loaded via data attributes
<div data-component="hero" data-src="components/hero.html"></div>
```

### Step Navigation

Navigate between steps using:
- **Previous/Next buttons** at the bottom of each step
- **URL hash navigation** (e.g., `#step-1`)
- **Direct links** in the navigation menu

## 🎨 Customization

### Adding New Steps

1. Create a new HTML file in the `components/` directory
2. Add the step content with appropriate styling
3. Reference it in `index.html` using the `data-component` attribute

### Styling

Modify `style.css` for custom styles, or use Tailwind utility classes directly in the HTML components.

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to submit issues or pull requests to improve this guide!

## 🔗 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

---

Built with ❤️ using vanilla HTML, CSS, and JavaScript