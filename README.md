# CPA Firm Website

A full-stack web application for a CPA and law office, built with Next.js and Firebase. Features dynamic content management, blog system, and responsive design supporting both English and Arabic (RTL).

## Tech Stack

- **Frontend**: Next.js 10, React 17
- **Backend**: Firebase (Firestore, Storage)
- **Styling**: CSS/SCSS, Bootstrap
- **Deployment**: Firebase Hosting (static export)

## Key Features & Accomplishments

- Full-stack development with Firebase integration for real-time data management
- Dynamic blog creation system with image upload and content management
- Multi-template architecture supporting various landing page designs
- Responsive, mobile-first design with RTL language support for Arabic content
- Optimized performance with Next.js static site generation
- Firebase Security Rules implementation for secure data access

## Project Highlights

- Built custom components and reusable React architecture
- Integrated Firebase Firestore for database operations and Firebase Storage for media management
- Implemented environment variable configuration for secure credential management
- Created modular component structure for maintainable codebase

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3002` to view the application.

For production deployment:
```bash
npm run build
```

## Environment Setup

Create a `.env` file with Firebase credentials (see `.env.example` for template).

## Project Structure

- `components/` - Reusable React components organized by feature
- `pages/` - Next.js pages and routing
- `Firebase/` - Firebase configuration and initialization
- `public/` - Static assets (CSS, images, fonts)

---

Built with modern web technologies and best practices for scalability and maintainability.
