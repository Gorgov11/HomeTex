# Home Tex - Curtains & Blinds Business Website

## Overview

Home Tex is a full-stack web application for a curtains and blinds business in Cairo, Egypt. The application provides a modern, bilingual (English/Arabic) website with complete RTL support for Arabic users. It features a professional showcase of products and services, contact form functionality, and a responsive design optimized for both desktop and mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built using a modern React ecosystem with TypeScript for type safety. The application uses Vite as the build tool for fast development and optimized production builds. Component-based architecture is implemented with shadcn/ui for consistent design system components.

**Key Frontend Technologies:**
- React 18 with functional components and hooks
- TypeScript for type safety and better developer experience
- Wouter for lightweight client-side routing
- TanStack Query for server state management and API caching
- Tailwind CSS for utility-first styling with custom CSS variables
- React Hook Form with Zod validation for form handling

**Internationalization:**
- Custom language context provider supporting English and Arabic
- RTL (Right-to-Left) layout support for Arabic users
- Language toggle functionality with localStorage persistence
- Complete translation system with type-safe translation keys

### Backend Architecture
The server follows a REST API pattern using Express.js with TypeScript. The architecture separates concerns with dedicated modules for routing, storage abstraction, and middleware handling.

**Server Structure:**
- Express.js server with middleware for JSON parsing and logging
- Modular route registration system in `/server/routes.ts`
- Storage abstraction layer supporting both in-memory and database implementations
- Request/response logging middleware for API monitoring
- Error handling middleware with proper HTTP status codes

### Data Storage Solutions
The application uses a flexible storage architecture that supports both development and production environments:

**Development Storage:**
- In-memory storage implementation for rapid development
- No external dependencies required for local development

**Production Storage:**
- PostgreSQL database with Drizzle ORM for type-safe database operations
- Neon Database serverless PostgreSQL for cloud deployment
- Database schema defined in TypeScript with automatic migrations

**Database Schema:**
- Users table for potential authentication features
- Contact submissions table for form data storage
- UUID primary keys with automatic generation
- Timestamp tracking for audit trails

### Authentication and Authorization
The current implementation includes a foundation for user authentication with a users table and password storage capability. The storage interface defines methods for user creation and retrieval, though authentication middleware is not yet implemented in the routes.

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL for production data storage
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Drizzle Kit**: Migration management and schema generation

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled React components
- **shadcn/ui**: Pre-built component library built on top of Radix UI
- **Lucide React**: Icon library for consistent iconography
- **Font Awesome**: Additional icon library for social media icons

### Development Tools
- **Vite**: Fast build tool with HMR and optimized bundling
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Replit Integration**: Development environment support with runtime error overlay

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Styling and Design
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Class Variance Authority**: Utility for creating type-safe component variants
- **clsx**: Utility for conditional CSS class names
- **Embla Carousel**: Touch-friendly carousel component library

### Fonts and Assets
- **Google Fonts**: Inter font family for modern typography
- **Custom CSS Variables**: Theme system supporting light/dark modes
- **Unsplash Images**: Placeholder images for product showcases