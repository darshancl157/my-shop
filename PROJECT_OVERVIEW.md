# E-Commerce Platform - AI Project Overview

## Project Summary

Build a production-quality, full-stack e-commerce platform using modern software engineering practices. The primary objective is to learn and apply scalable architecture, clean code principles, testing, system design, and AI-assisted development. AI features should be added incrementally after the core platform is complete.

This project should resemble how a real product company builds software rather than a tutorial or coding challenge.

---

# Primary Goals

- Build a scalable full-stack application.
- Follow production-grade architecture and coding standards.
- Learn frontend and backend engineering.
- Apply clean architecture and SOLID principles.
- Build reusable and maintainable components.
- Write comprehensive tests.
- Introduce AI, MCP, and agent workflows after the core application is stable.

---

# Technology Stack

## Frontend

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- Zustand
- SCSS Modules
- React Hook Form

## Backend

- Node.js
- Express
- TypeScript
- MongoDB
- JWT Authentication

## Testing

- Jest
- React Testing Library

## Tooling

- pnpm
- Turborepo
- ESLint
- Prettier
- Husky
- lint-staged

---

# Development Philosophy

Every feature should follow this workflow:

1. Understand the business problem.
2. Design the solution.
3. Define APIs and data models.
4. Implement the smallest working solution.
5. Review and refactor.
6. Write tests.
7. Document the implementation.

Do not skip directly to coding.

---

# Architecture Principles

Always prefer:

- Feature-based architecture
- Modular design
- Reusable components
- Separation of concerns
- SOLID principles
- DRY
- Composition over inheritance
- Type safety
- Accessibility
- Performance
- Readability
- Maintainability

Avoid unnecessary abstraction and premature optimization.

---

# Frontend Guidelines

- Use React functional components.
- Use strict TypeScript.
- Avoid `any`.
- Prefer named exports.
- Keep components small and focused.
- Extract business logic into custom hooks.
- Keep UI separate from business logic.
- Use TanStack Query for server state.
- Use Zustand for client state.
- Use SCSS Modules for styling.
- Handle loading, empty, and error states.
- Build responsive and accessible interfaces.

---

# Backend Guidelines

- Follow layered architecture.
- Keep controllers thin.
- Place business logic inside services.
- Keep database access inside repositories.
- Validate every request using Zod.
- Use centralized error handling.
- Return consistent API responses.
- Keep modules independent.

---

# Initial Features

## Authentication

- Register
- Login
- Logout
- Refresh token
- Forgot password
- User profile

---

## Home

- Featured products
- Categories
- Popular products
- Search

---

## Products

- Product listing
- Product details
- Search
- Filters
- Sorting
- Pagination

---

## Categories

- Browse categories
- Category pages

---

## Shopping Cart

- Add to cart
- Remove from cart
- Update quantity
- Save cart

---

## Wishlist

- Add products
- Remove products
- Move to cart

---

## Checkout

- Address management
- Shipping
- Payment simulation
- Order confirmation

---

## Orders

- Order history
- Order details
- Order status

---

## User Profile

- Personal information
- Addresses
- Password management

---

## Admin

- Dashboard
- Product management
- Category management
- Inventory
- Order management
- User management

---

# Future AI Features

These should be implemented after the core platform is complete.

## AI Shopping Assistant

Examples:

- Find products based on natural language.
- Compare products.
- Explain product specifications.
- Recommend products.
- Summarize customer reviews.

---

## AI Admin Assistant

Examples:

- Generate product descriptions.
- Improve SEO content.
- Suggest inventory replenishment.
- Analyze sales trends.
- Summarize customer feedback.

---

## MCP Integration

Future integrations:

- Product database
- Inventory
- Order management
- GitHub
- Documentation

---

## AI Agents

Future workflows:

- Analyze inventory
- Generate reorder recommendations
- Review product catalog
- Detect missing product information
- Generate reports

---

# Coding Standards

Always:

- Write clean and readable code.
- Prefer reusable solutions.
- Keep files small.
- Keep functions focused.
- Avoid duplicated logic.
- Use meaningful names.
- Handle errors gracefully.
- Write tests for business logic.
- Keep commits small and descriptive.

---

# Accessibility

Every feature should support:

- Keyboard navigation
- Semantic HTML
- Proper labels
- Focus management
- Screen readers
- Responsive layouts

Accessibility is required for every implementation.

---

# Performance

Optimize for:

- Minimal re-renders
- Code splitting
- Lazy loading
- Efficient API requests
- Optimized images
- Fast page loads

Measure performance before optimizing.

---

# Testing Strategy

Prioritize:

- Unit tests
- Component tests
- Integration tests
- End-to-end tests for critical user journeys

---

# AI Assistant Instructions

When implementing any feature:

- Understand the existing architecture before writing code.
- Reuse existing components whenever possible.
- Maintain consistency with project conventions.
- Explain architectural decisions when introducing new patterns.
- Suggest improvements if a better approach exists.
- Never introduce unnecessary dependencies.
- Keep the solution simple, scalable, and production-ready.

If requirements are ambiguous, ask clarifying questions instead of making assumptions.

The goal is not only to build a working application but also to create a high-quality portfolio project that demonstrates senior-level software engineering practices.
