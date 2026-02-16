# React Dashboard App

A modern React application with a dashboard and multiple components featuring basic routing with React Router.

## Project Structure

```
react-dashboard-app/
├── src/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Component1.jsx
│   │   └── Component2.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

## Components

### Dashboard
The main landing page that displays information about the application and navigation options.

### Component 1
An interactive component featuring:
- Counter with increment/decrement/reset functionality
- Name input field with greeting display

### Component 2
A to-do list manager with:
- Add new items functionality
- Delete items functionality
- Dynamic list rendering

## Features

- ✅ React 18+ with hooks
- ✅ React Router v6 for navigation
- ✅ Vite for fast development and building
- ✅ Responsive navigation bar
- ✅ State management with useState hook
- ✅ Modern CSS styling

## Installation

1. Navigate to the project directory:
```bash
cd react-dashboard-app
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000` automatically.

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Navigation

Use the navigation bar at the top to switch between:
- **Dashboard** - Main landing page
- **Component 1** - Interactive counter and input demo
- **Component 2** - To-do list manager

## Technologies Used

- React 18
- React Router DOM v6
- Vite
- CSS3

## License

MIT
