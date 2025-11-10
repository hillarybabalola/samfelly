# Samfelly - Homework Help Website

A dynamic, interactive website for Samfelly, an afterschool homework help non-profit organization. Built with React and featuring a beautiful green notebook paper theme.

## Features

- **Green Notebook Paper Theme**: Light and airy design with authentic notebook styling
- **Interactive Sidebar**: Left-side dropdown menu with smooth animations
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Multiple Pages**:
  - Home: Landing page with organization overview
  - About: Detailed information about Samfelly
  - Hansteps x Samfelly: Partnership page
- **Smooth Animations**: Floating elements, hover effects, and transitions
- **Modern Tech Stack**: React 18, Vite for fast development

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
samfelly/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Sidebar.css
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── Home.css
│   │       ├── About.jsx
│   │       ├── About.css
│   │       ├── Hansteps.jsx
│   │       └── Hansteps.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **CSS3**: Custom animations and styling
- **Google Fonts**: Indie Flower & Quicksand fonts

## Design Features

- Authentic notebook paper background with ruled lines
- Green color scheme (primary: #66bb6a, secondary: #4caf50)
- Floating animated icons
- Interactive cards with hover effects
- Accordion-style FAQs
- Progress rings and statistics
- Responsive navigation with mobile hamburger menu

## License

MIT
