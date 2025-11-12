# Nitin Dalvi and Company - Website

A stunning, modern website built with React, Tailwind CSS, and Vite for Nitin Dalvi and Company - Chartered Accountants.

## Features

- 🎨 Modern, responsive design based on professional designs
- ⚡ Fast performance with Vite
- 🎯 React Router for seamless navigation
- 📱 Fully responsive mobile-first design
- 🎨 Tailwind CSS for styling
- 🚀 Ready for Vercel deployment

## Pages

- **Home** - Hero section, services overview, client testimonials
- **About Us** - Company history, mission & values, team members
- **Services** - Detailed service offerings with filtering
- **Contact** - Contact form and office information

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect the Vite configuration
4. The site will be deployed automatically

Alternatively, you can use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
├── src/
│   ├── components/     # Reusable components (Header, Footer, Layout)
│   ├── pages/          # Page components (Home, About, Services, Contact)
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles and Tailwind imports
├── public/             # Static assets
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── vercel.json         # Vercel deployment configuration
```

## Technologies Used

- **React 18** - UI library
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Material Symbols** - Icon library

## License

© 2024 Nitin Dalvi and Company. All Rights Reserved.

