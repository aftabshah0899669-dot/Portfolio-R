# Portfolio One

A professional React-based portfolio application built with JavaScript and Tailwind CSS.

## Features

- **Multi-Page Routing**: Uses `react-router-dom` (HashRouter) for client-side navigation.
- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop.
- **Pages**:
  - **Home**: Introduction and hero section.
  - **Projects**: Grid layout showcasing portfolio items with hover effects and relevant imagery.
  - **Contact**: Functional-looking contact form and details.
  - **404**: Custom "Page Not Found" handler.
- **Components**:
  - **Navbar**: Responsive navigation bar with mobile hamburger menu.
  - **Footer**: Sticky footer with social links.
  - **Layout**: Shared layout wrapper using `Outlet`.

## Tech Stack

- React 18
- JavaScript
- Tailwind CSS
- Lucide React (Icons)
- Framer Motion (Animations)
- React Router DOM

## Setup

1. This project is designed to run in a React environment.
2. Dependencies are standard and should be resolvable by most bundlers (Vite, CRA, Webpack).
3. `HashRouter` is used to ensure compatibility with static file hosting.

## Customization

- Update `pages/Projects.tsx` to modify the project list and images.
- Update `pages/Contact.tsx` to hook up a real form backend.
- Update `metadata.json` for general app info.

## License

MIT