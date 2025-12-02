# Birthday Celebration Website

## Overview

A playful, interactive single-page birthday celebration website built with React, TypeScript, and Express. The application features animated components including floating balloons, an interactive birthday cake with clickable candles, rotating birthday messages, and party statistics with count-up animations. The design emphasizes joy and celebration with confetti effects, smooth transitions, and a vibrant color scheme.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server with HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing (single route application)
- Single-page application (SPA) architecture with all content on the homepage

**UI Component System**
- **Shadcn/UI** component library with Radix UI primitives for accessibility
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Framer Motion** for declarative animations and transitions
- **canvas-confetti** library for celebratory particle effects
- Custom design system defined in `design_guidelines.md` with playful typography (Fredoka/Pacifico display fonts, DM Sans/Inter for body text)

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Local component state with React hooks for UI interactions (candle lighting, carousel navigation)
- No global state management needed for this simple application

**Key Interactive Features**
1. Auto-triggering confetti animations on page load and user interactions
2. Interactive birthday cake with 5 clickable candles and flame animations
3. Auto-rotating message carousel with manual navigation controls
4. Scroll-triggered count-up animations for party statistics
5. Floating balloon animations with staggered entrance delays

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for the HTTP server
- Minimal API surface - primarily serves static assets
- Custom logging middleware for request/response tracking
- Route registration system in `server/routes.ts` (currently placeholder)

**Development vs Production**
- Development: Vite middleware integration for HMR and instant updates
- Production: Pre-built static assets served from `dist/public`
- Build process uses esbuild for server bundling with selective dependency bundling (allowlist approach to reduce cold start times)

**Storage Layer**
- In-memory storage implementation (`MemStorage`) with interface pattern (`IStorage`)
- User schema defined with Drizzle ORM
- Currently uses ephemeral storage - no persistent database connected
- Database-ready architecture (Drizzle config points to PostgreSQL via `DATABASE_URL`)

### Data Storage

**ORM & Schema**
- **Drizzle ORM** for type-safe database operations
- Schema definition in `shared/schema.ts` with Zod validation
- PostgreSQL dialect configured (Neon serverless driver included)
- Users table with UUID primary keys, username, and password fields
- Migration system configured to output to `./migrations` directory

**Current State**
- Application does not require database for current functionality
- Storage interface exists for future user authentication or visitor tracking features
- In-memory implementation allows application to run without database provisioning

### External Dependencies

**Third-Party Services**
- **Neon Database** - PostgreSQL serverless database (configured but not actively used)
- **Google Fonts** - Fredoka and DM Sans font families loaded via CDN

**Development Tools**
- **Replit** - Development environment with custom plugins:
  - `@replit/vite-plugin-runtime-error-modal` for error overlays
  - `@replit/vite-plugin-cartographer` for code mapping
  - `@replit/vite-plugin-dev-banner` for development indicators

**Animation & UI Libraries**
- Radix UI component primitives (accordion, dialog, dropdown, etc.)
- Framer Motion for animation orchestration
- Canvas Confetti for particle effects
- Lucide React for iconography

**Build & Development**
- TypeScript for type checking across client and server
- PostCSS with Tailwind and Autoprefixer
- Path aliases configured: `@/` for client, `@shared/` for shared code, `@assets/` for static assets