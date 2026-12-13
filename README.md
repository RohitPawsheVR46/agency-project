# Agency Project

A responsive digital agency landing page built with React and Vite. The site introduces the agency, showcases its services and selected work, presents the team, and lets visitors send a contact message.

## Features

- Services, client logos, portfolio, team, and contact sections
- Light and dark theme toggle
- Scroll-triggered animations powered by Motion
- Contact form submissions through [Web3Forms](https://web3forms.com/)
- Responsive layout styled with Tailwind CSS

## Tech stack

- React 19
- Vite
- Tailwind CSS 4
- Motion
- React Hot Toast

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server with hot reload. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. Run `npm run build` first. |
| `npm run lint` | Check the project with ESLint. |

## Project structure

```text
src/
  assets/       Images, icons, logos, and asset data
  components/   Page sections and reusable UI components
  App.jsx       Landing page composition and theme state
  main.jsx      React entry point
  index.css     Global styles and Tailwind CSS setup
public/         Static files served directly by Vite
```

