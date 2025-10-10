# Third-Party Libraries Documentation

## Overview
This document catalogs all third-party libraries and services integrated into the Intelligent Notepad application. Each entry includes its purpose, integration point, and key considerations, providing a complete blueprint for development and compliance.

## 1. Frontend Core & Development

| Library | Version | Purpose | Integration & Notes |
| :--- | :--- | :--- | :--- |
| **React** | 18 | Core UI library. | Foundation for the component-based architecture. |
| **TypeScript** | Latest | Static type checking. | Enhances code quality and developer experience. |
| **Vite** | 6.3.4 | Build tool and dev server. | Provides fast cold starts and HMR (Hot Module Replacement). |
| **React Router** | Latest | Client-side routing. | Manages navigation between screens (Dashboard, Editor, AI Workspace). |

## 2. UI, Styling & Design System

| Library | Version | Purpose | Integration & Notes |
| :--- | :--- | :--- | :--- |
| **Tailwind CSS** | Latest | Utility-first CSS framework. | Used for all low-level styling. |
| **Shadcn/ui** | Latest | Reusable component library. | Base set of accessible, unstyled components (built on Radix UI). Customized with Tailwind. |
| **MagicUI** | Latest | Pre-built animated components. | Used for complex, interactive UI blocks (e.g., animated backgrounds, card reveals). |
| **Lightswind UI** | Latest | Template & block library. | Provides pre-built sections (headers, footers) to accelerate development. |
| **Lucide React** | Latest | Icon library. | Consistent, sharp icons throughout the application. |

## 3. Interactions, Animations & UX

| Library | Version | Purpose | Integration & Notes |
| :--- | :--- | :--- | :--- |
| **Framer Motion** | Latest | Production-ready motion library. | Handles page transitions, component animations, and layout shifts. |
| **Floating UI** | Latest | Positioning for tooltips, popovers. | Used by Shadcn/ui under the hood; direct use for custom floating elements. |
| **React Hook Form** | Latest | Performant forms with easy validation. | Manages all form state (note editor, settings, AI prompts). |
| **Zod** | Latest | TypeScript-first schema validation. | Paired with React Hook Form for runtime type checking and validation. |
| **Sonner** | Latest | Toast notifications. | Provides elegant, accessible toast messages for user feedback (success, errors). |
| **Joyride** | Latest | User onboarding tours. | Creates interactive walkthroughs for new users. |

## 4. State Management & Data Fetching

| Library | Version | Purpose | Integration & Notes |
| :--- | :--- | :--- | :--- |
| **Zustand** | Latest | Minimalist global state management. | Manages UI state (theme, modals, active note, filters). |
| **React Query (TanStack Query)** | Latest | Server-state management, caching, synchronization. | **Core to data flow.** Fetches, caches, and syncs notes/tags with Supabase. Provides offline support. |
| **LyteNyte** | Latest | Data grids and admin panels. | For future features like table views of notes or an admin dashboard. |

## 5. Backend & External Services

| Library/Service | Version | Purpose | Integration & Notes |
| :--- | :--- | :--- | :--- |
| **Supabase** | Latest | Backend-as-a-Service (BaaS). | **Primary backend.** Provides PostgreSQL database, real-time subscriptions, auth (integrated with Clerk), and storage. |
| **Clerk** | 4.30.0 | Authentication and user management. | Handles sign-up, login, OAuth (Google, etc.), and multi-factor authentication. Passes JWT to Supabase. |
| **Inngest** | Latest | Event-driven background job processing. | Handles async tasks triggered by note updates (e.g., AI processing pipeline). |
| **Google Gemini API** | v1 | AI text generation and analysis. | Powers all AI features (summarization, generation, etc.). Called securely via Supabase Edge Functions. |

## 6. Security & Compliance Considerations

| Library/Service | License | Security/Compliance Notes |
| :--- | :--- | :--- |
| **Clerk** | Commercial | SOC 2 compliant. Handles PII securely. No passwords stored on our infrastructure. |
| **Supabase** | Apache 2.0 | GDPR compliant. Data encrypted at rest and in transit. Relies on PostgreSQL's security model. |
| **Google Gemini API** | Commercial | Data sent to the API is subject to Google's Cloud AI & ML Data Governance policies. We must ensure user note content is handled per our privacy policy. |
| **All OSS Libraries** | MIT/ISC | All core open-source libraries (React, Vite, Zod, etc.) use permissive licenses with no known conflicts. |

## 7. Development & Build Tools

| Library | Version | Purpose | Integration & Notes |
| :--- | :--- | :--- | :--- |
| **ESLint** | Latest | Code linting. | Enforces code quality rules. |
| **Prettier** | Latest | Code formatting. | Ensures consistent code style. |
| **Vitest** | Latest | Unit testing framework. | Used for testing components and utilities. Integrates with Vite. |

## Integration Summary & Tech Stack Synergy

The libraries were chosen for their interoperability and to fulfill specific, non-overlapping roles:

- **React + TypeScript + Vite** form the robust foundation.
- **Tailwind + Shadcn/ui** provide a scalable and accessible design system.
- **Zustand + React Query** create a powerful and resilient state management duo for client and server state.
- **Supabase + Clerk** deliver a secure, full-featured backend with minimal setup.
- **Framer Motion + Sonner + Joyride** focus on delivering a polished, user-centric experience.
- **The entire stack is type-safe from the database (Supabase Types) to the UI (TypeScript).**

This carefully curated selection ensures high developer productivity, application performance, and a superior end-user experience.