# IncentivIQ - Sales Compensation Management Platform

## Overview

IncentivIQ is a comprehensive sales compensation management platform built with a modern full-stack architecture. The application provides role-based dashboards for sales representatives, managers, directors, and administrators to track, manage, and analyze compensation plans and performance metrics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme and IncentivIQ branding
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **Session Management**: Express sessions with PostgreSQL store
- **Authentication**: Replit Auth with OpenID Connect

### Key Components

#### Authentication System
- **Provider**: Replit Auth integration with OpenID Connect
- **Session Storage**: PostgreSQL-based session store using connect-pg-simple
- **Authorization**: Role-based access control (sales-rep, manager, director, admin)
- **Session Security**: HTTP-only cookies with secure flags for production

#### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Management**: Centralized schema definitions in shared directory
- **Migrations**: Drizzle-kit for database migrations
- **Connection**: Neon serverless with WebSocket support for real-time capabilities

#### UI Component System
- **Base**: Radix UI primitives for accessibility and functionality
- **Styling**: Class Variance Authority (CVA) for consistent component variants
- **Theme**: Custom dark theme with IncentivIQ brand colors
- **Responsive**: Mobile-first design with Tailwind breakpoints

#### Role-Based Dashboard System
- **Sales Rep**: Personal compensation tracking, targets, and performance metrics
- **Manager**: Team oversight, compensation plan management, and reporting
- **Director**: Multi-team analytics, strategic planning, and performance analysis
- **Admin**: System administration, user management, and global settings

## Data Flow

### Authentication Flow
1. User selects role on landing page
2. Redirects to Replit Auth (/api/login)
3. OpenID Connect authentication with Replit
4. Session creation and user profile storage
5. Role-based dashboard redirect

### Data Management Flow
1. Client requests data through TanStack Query
2. Express API routes handle business logic
3. Drizzle ORM manages database operations
4. PostgreSQL stores persistent data
5. Response caching and state management on client

### Compensation Plan Workflow
1. Create/update compensation plans through API
2. Validation using Zod schemas
3. Database persistence with audit trails
4. Real-time updates via query invalidation
5. Role-based data filtering and access control

## External Dependencies

### Database Services
- **Neon**: Serverless PostgreSQL hosting
- **Connection**: WebSocket-enabled for real-time features

### Authentication Services
- **Replit Auth**: OpenID Connect provider
- **Session Management**: PostgreSQL-backed session store

### Development Tools
- **Replit Integration**: Development environment optimizations
- **Vite Plugins**: Runtime error overlay and development cartographer

### UI Libraries
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon system
- **TailwindCSS**: Utility-first styling
- **React Hook Form**: Form state management with validation

## Recent Changes

### Latest Updates (January 2025)
- **Enhanced Plan Automation**: Comprehensive AI plan generator with 8+ input parameters including role, experience, territory, product category, performance history, and market competition
- **Business Rules Database**: Populated with 6 realistic pharmaceutical industry business rules covering eligibility, calculations, and compliance requirements
- **Advanced AI Logic**: Enhanced AI service with sophisticated parameter-based calculations for base salary, commission rates, and plan structures
- **Comprehensive Plan Insights**: AI recommendations now include detailed reasoning, plan insights, and parameter-specific adjustments
- **Role-Based Calculations**: Dynamic compensation adjustments based on sales role hierarchy (rep, senior rep, key account, territory manager, sales manager)
- **Territory-Specific Adjustments**: Compensation factors for urban, suburban, rural, and mixed territories with appropriate difficulty multipliers
- **Product Category Expertise**: Enhanced commission rates for oncology (1.3x) and specialty pharmaceuticals (1.2x) reflecting market complexity
- **Performance History Integration**: AI considers past performance (exceeds, meets, below expectations, new hire) for personalized plan optimization
- **Market Competition Factors**: Competitive market adjustments to ensure talent retention and market positioning
- **Market Share Optimization**: Advanced analytics feature with external market data integration, competitor analysis, and AI-powered growth opportunity identification
- **Brand Promotion**: Campaign creation and tracking with AI-generated promotional strategies, ROI calculations, and performance metrics
- **Excel Import Feature**: Added comprehensive Excel file import to Quota Optimization with template download and data validation
- **Enhanced Data Processing**: Quota optimization now uses imported Excel data for more accurate calculations
- **Visual Data Indicators**: UI shows when Excel data is being used vs manual parameters with color-coded buttons
- **Complete UI/UX Overhaul**: Added professional logo, navigation, header, and footer with Genpact branding
- **Hero Section**: Innovative animated incentive compensation visualization with floating data points and orbiting elements
- **Navigation System**: Global navigation bar with role-based menu and user dropdown
- **Footer Design**: Comprehensive footer with contact information, features links, and "© 2025 Genpact" copyright
- **Landing Page**: Modern hero-driven design with role selection, features showcase, and testimonials
- **Simulation Engine**: Comprehensive real-time "what-if" modeling with interactive charts and global map
- **Brand Identity**: IncentivIQ logo with animated gradient and "Pro" badge
- **Responsive Design**: Mobile-first approach with galaxy-themed dark UI and pharma-specific branding

## Deployment Strategy

### Build Process
1. **Frontend**: Vite builds optimized React bundle to dist/public
2. **Backend**: esbuild compiles TypeScript server to dist/index.js
3. **Assets**: Static assets served from build output directory

### Environment Configuration
- **Development**: Hot reload with Vite dev server middleware
- **Production**: Express serves static files and API routes
- **Database**: Environment-based connection strings
- **Sessions**: Secure cookie configuration per environment

### Database Management
- **Schema**: Centralized in shared/schema.ts
- **Migrations**: Drizzle-kit manages schema changes
- **Deployment**: Push-based deployments for schema updates

### Security Considerations
- **Authentication**: Secure OpenID Connect with Replit
- **Authorization**: Role-based access control at API level
- **Sessions**: HTTP-only, secure cookies with proper expiration
- **Database**: Prepared statements via Drizzle ORM prevent SQL injection
- **CORS**: Configured for Replit hosting environment