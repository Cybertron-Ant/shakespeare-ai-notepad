# Frontend Documentation

## 1. Overview
The frontend is a modern, responsive React 18 application built with TypeScript and Vite. It prioritizes a polished, animated user experience tailored for writers and content creators, with deep AI integration and robust offline capabilities.

## 2. Technical Stack
- **Core Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6.3.4
- **Routing:** React Router
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/ui (base components), MagicUI (advanced animated components), Lightswind UI (pre-built blocks)
- **Icons:** Lucide React
- **Animations & Interactions:** Framer Motion, Floating UI
- **Forms & Validation:** React Hook Form + Zod
- **State Management:** Zustand (Global State), React Query (Server State)
- **Notifications:** Sonner (Toasts)
- **Onboarding:** Joyride
- **Data Grids/Tables:** LyteNyte (for future admin dashboards)
- **Authentication UI:** Clerk Components

## 3. Navigation Structure
A responsive hybrid layout that adapts to desktop and mobile.

### Desktop Layout
- **Persistent Sidebar:** Contains navigation links for `Dashboard`, `AI Workspace`, and `Profile`.
- **Top Bar:** Houses global search, user avatar menu, and quick action buttons.
- **Main Content Area:** The `Dashboard` (note list) and `Editor` view are displayed here. The editor can open inline or as a full-screen modal.

### Mobile Layout
- **Bottom Navigation Bar:** Fixed bar with icons for `Notes` (Dashboard), `AI`, `Create` (FAB), and `Profile`.
- **Floating Action Button (FAB):** For quickly creating a new note.
- **Full-Screen Views:** The `Editor` and `AI Workspace` occupy the entire screen with slide-in/out animations.

## 4. Key Screens & Components

### 4.1. Authentication Screen
- **Component:** `features/auth/components/AuthPage.tsx`
- **Description:** A gateway screen powered by Clerk's pre-built UIs (`<SignIn />`, `<SignUp />`).
- **Features:**
  - Email/Password and OAuth (Google, etc.) flows.
  - Password reset.
- **Post-Auth:** Redirects to `/dashboard`.
- **Offline Behavior:** Displays a cached, read-only version of the Dashboard if previously authenticated, with a "Reconnect" prompt.

### 4.2. Dashboard / Notes List View
- **Route:** `/dashboard`
- **Component:** `features/dashboard/components/DashboardPage.tsx`
- **Description:** The central hub for viewing and managing all notes.
- **Features:**
  - **Layout:** `DashboardLayout` (manages sidebar/topbar)
  - **Search Bar:** `GlobalSearch` component with future semantic AI search.
  - **Filtering:** `NoteFilters` component (by tags, date).
  - **Notes List:** `NotesList` component using virtualized lists for performance.
  - **FAB:** `CreateNoteFAB` that opens the editor.
  - **AI Quick Actions:** `AIDashboardActions` (e.g., "Summarize All", "Suggest Categories").
- **State:** Managed via React Query (cache) and Zustand (UI state like filter values).
- **Offline Behavior:** Renders notes from the local Supabase cache/IndexedDB.

### 4.3. Single Note Editor View
- **Route:** `/editor/:noteId?` (optional `noteId` for new notes)
- **Component:** `features/editor/components/EditorPage.tsx`
- **Description:** A full-featured rich text editor for note composition.
- **Features:**
  - **Editor Core:** `RichTextEditor` (Tiptap/Quill implementation)
  - **AI Toolbar:** `AISidebar` providing context-aware buttons (Summarize, Expand, Rewrite, Tag).
  - **Autosave:** `useAutoSave` hook leveraging React Query's background sync.
- **State:** Current note content in local component state; synced to global state/Zustand on save; persisted via React Query to Supabase.
- **Offline Behavior:** Saves drafts locally. On reconnect, it attempts to sync with the backend.

### 4.4. AI Workspace
- **Route:** `/ai-workspace`
- **Component:** `features/ai-workspace/components/AIWorkspacePage.tsx`
- **Description:** A dedicated space for free-form interaction with the Gemini AI.
- **Features:**
  - **Prompt Interface:** `PromptInput` with history.
  - **Output Display:** `AIResponseViewer`
  - **Integration:** `InsertToNoteButton` that opens a modal to select a note and insert the generated text.
- **State:** Prompt history managed by Zustand; AI streaming state managed locally.

### 4.5. User Profile / Settings Screen
- **Route:** `/profile`
- **Component:** `features/profile/components/ProfilePage.tsx`
- **Description:** For managing user account and application preferences.
- **Features:**
  - **Account Management:** `<UserProfile />` component from Clerk.
  - **App Settings:** `AppSettings` component (Theme toggle, AI tone preference, note sorting).
- **State:** UI preferences (theme, etc.) stored in Zustand and persisted to localStorage.

## 5. Styling Approach
- **Foundation:** Tailwind CSS for utility-first styling.
- **Components:** Shadcn/ui used as the primary component library, ensuring accessibility and consistency.
- **Animations:** Framer Motion for page transitions, component animations, and the FAB.
- **Micro-interactions:** Floating UI for tooltips and popovers; MagicUI for more complex, ready-made animations.

## 6. State Management
- **Zustand (Global Client State):**
  - UI State (theme, modals, sidebar collapse)
  - Application preferences
  - AI Workspace prompt history
  - Client-side filter states
- **React Query (Server State):**
  - CRUD operations for `notes` and `tags`.
  - Automatic caching, background sync, and offline support.
  - Manages loading and error states for all async data.

## 7. Form Handling
- **Library:** React Hook Form
- **Validation:** Zod schemas for all form data (note creation, settings, AI prompts).
- **Components:** Forms are built using Shadcn/ui form components (`Form`, `FormField`, etc.) for seamless integration.

## 8. Folder Structure (Feature-First Architecture)
```

src/
├──features/
│├── auth/
││   ├── components/
││   └── hooks/
│├── dashboard/
│├── editor/
│├── ai-workspace/
│└── profile/
├──lib/          # Utilities, configurations (TanStack Query client, Zod schemas)
├──components/   # Truly shared, reusable UI components (from Shadcn)
├──stores/       # Zustand store definitions
└──types/        # Global TypeScript definitions

```