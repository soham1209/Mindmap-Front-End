// src/data/mindmapData.js
export const INITIAL_DATA = {
  id: "root",
  title: "React Engineering",
  description: "A comprehensive roadmap for modern React frontend development, covering core concepts, ecosystem tools, and performance optimization.",
  color: "#4f46e5", // Indigo
  children: [
    {
      id: "core-concepts",
      title: "Core Fundamentals",
      description: "The essential building blocks of React that every engineer must master.",
      color: "#0891b2", // Cyan
      children: [
        {
          id: "hooks",
          title: "Hooks API",
          description: "Managing state and side effects in functional components.",
          children: [
            {
              id: "basic-hooks",
              title: "Basic Hooks",
              description: "useState, useEffect, and useContext for daily logic.",
            },
            {
              id: "advanced-hooks",
              title: "Advanced Hooks",
              description: "useReducer, useMemo, and creating Custom Hooks for logic reuse.",
            },
          ],
        },
        {
          id: "rendering",
          title: "Rendering Lifecycle",
          description: "Understanding the Virtual DOM, reconciliation, and commit phases.",
        },
      ],
    },
    {
      id: "ecosystem",
      title: "Ecosystem & Tooling",
      description: "Standard libraries and build tools used in production-grade applications.",
      color: "#ca8a04", // Yellow/Gold
      children: [
        {
          id: "state-management",
          title: "State Management",
          description: "Handling complex data flows across the application.",
          children: [
            {
              id: "global-state",
              title: "Global Store",
              description: "Redux Toolkit, Zustand, or Recoil for cross-component data.",
            },
            {
              id: "server-state",
              title: "Server State",
              description: "TanStack Query (React Query) for caching and synchronizing API data.",
            },
          ],
        },
        {
          id: "routing",
          title: "Routing",
          description: "React Router or TanStack Router for single-page application navigation.",
        },
      ],
    },
    {
      id: "advanced",
      title: "Advanced Patterns",
      description: "Techniques for scaling, styling, and optimizing large applications.",
      color: "#be185d", // Pink
      children: [
        {
          id: "performance",
          title: "Performance",
          description: "Optimization techniques to improve Core Web Vitals.",
          children: [
            {
              id: "code-splitting",
              title: "Code Splitting",
              description: "Using React.lazy and Suspense to reduce initial bundle size.",
            },
            {
              id: "re-renders",
              title: "Render Optimization",
              description: "Preventing wasted renders with memoization and stable references.",
            },
          ],
        },
        {
          id: "testing",
          title: "Testing Strategy",
          description: "Jest, React Testing Library, and Cypress for end-to-end confidence.",
        },
      ],
    },
  ],
};