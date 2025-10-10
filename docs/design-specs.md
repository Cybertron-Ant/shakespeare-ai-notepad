Generated Document: design-specs.md

```markdown
# Design Specifications & UI/UX Guidelines

## Overview
This document defines the complete design system, visual language, and user experience specifications for the Intelligent Notepad application. It ensures consistency across all user interfaces and provides a reference for developers and designers.

## 1. Design System Foundation

### 1.1. Design Tokens & Variables

#### Color Palette
```css
/* Primary Colors */
--primary-50: #f0f9ff;
--primary-100: #e0f2fe;
--primary-500: #0ea5e9;  /* Sky-500 - Primary brand color */
--primary-600: #0284c7;
--primary-900: #0c4a6e;

/* Semantic Colors */
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
--info: #3b82f6;

/* Neutral Colors */
--white: #ffffff;
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-500: #6b7280;
--gray-700: #374151;
--gray-900: #111827;
--black: #000000;

/* Background Colors */
--bg-primary: var(--white);
--bg-secondary: var(--gray-50);
--bg-tertiary: var(--gray-100);

/* Text Colors */
--text-primary: var(--gray-900);
--text-secondary: var(--gray-700);
--text-tertiary: var(--gray-500);
--text-inverse: var(--white);
```

Typography Scale

```css
/* Font Families */
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

Spacing System

```css
/* Spacing Scale (8px base) */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

1.2. Layout & Grid System

Breakpoints

```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

Container Max Widths

```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
```

Grid Templates

```css
/* Dashboard Layout */
--grid-dashboard: 280px 1fr;
--grid-dashboard-mobile: 1fr;

/* Editor Layout */
--grid-editor: 1fr 320px; /* Content | AI Sidebar */
--grid-editor-mobile: 1fr;

/* Note List Layout */
--grid-notes: repeat(auto-fill, minmax(300px, 1fr));
```

2. Component Specifications

2.1. Button System

Primary Button

```tsx
<Button variant="primary" size="md">
  Create Note
</Button>
```

Specifications:

· Background: var(--primary-500)
· Hover: var(--primary-600)
· Text Color: var(--white)
· Padding: var(--space-3) var(--space-4)
· Border Radius: var(--radius-md)
· Font Weight: var(--font-medium)

Secondary Button

```tsx
<Button variant="secondary" size="md">
  Cancel
</Button>
```

Specifications:

· Background: var(--gray-100)
· Hover: var(--gray-200)
· Text Color: var(--gray-900)
· Border: 1px solid var(--gray-300)

Sizes

```css
/* Button Sizes */
--btn-sm: var(--space-2) var(--space-3);
--btn-md: var(--space-3) var(--space-4);
--btn-lg: var(--space-4) var(--space-6);
```

2.2. Input Fields

Text Input

```tsx
<Input
  type="text"
  placeholder="Enter note title..."
  variant="default"
  size="md"
/>
```

Specifications:

· Height: 40px (md), 48px (lg)
· Padding: var(--space-3)
· Border: 1px solid var(--gray-300)
· Border Radius: var(--radius-md)
· Focus Border: 2px solid var(--primary-500)

Textarea

```tsx
<Textarea
  placeholder="Start writing your note..."
  rows={6}
  resize="vertical"
/>
```

2.3. Card Components

Note Card

```tsx
<Card className="note-card">
  <CardHeader>
    <CardTitle>Note Title</CardTitle>
    <CardDescription>Last updated 2 hours ago</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Note preview content...</p>
  </CardContent>
  <CardFooter>
    <TagList tags={['research', 'ideas']} />
  </CardFooter>
</Card>
```

Specifications:

· Background: var(--white)
· Border: 1px solid var(--gray-200)
· Border Radius: var(--radius-lg)
· Box Shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
· Hover: shadow-md elevation

2.4. AI Feature Components

AI Sidebar

```tsx
<AISidebar
  position="right"
  width="320px"
  isOpen={isAIOpen}
  onClose={handleAIClose}
>
  <AIActions note={currentNote} />
</AISidebar>
```

Specifications:

· Width: 320px (desktop), 100vw (mobile)
· Background: var(--bg-secondary)
· Border Left: 1px solid var(--gray-200)
· Animation: Slide in from right with Framer Motion

AI Action Button

```tsx
<AIAction
  icon={<SparklesIcon />}
  label="Summarize"
  onClick={handleSummarize}
  loading={isSummarizing}
/>
```

3. Page Layout Specifications

3.1. Dashboard Layout

Desktop (≥ 1024px)

```
┌─────────────────┬────────────────────────────┐
│                 │                            │
│   SIDEBAR       │        MAIN CONTENT        │
│   • Navigation  │    • Notes Grid            │
│   • User Menu   │    • Search & Filters      │
│   • Tags        │    • Create Note FAB       │
│                 │                            │
└─────────────────┴────────────────────────────┘
```

Mobile (< 1024px)

```
┌────────────────────────────┐
│         HEADER             │
├────────────────────────────┤
│                            │
│        MAIN CONTENT        │
│    • Notes List            │
│    • Search Bar            │
│                            │
├────────────────────────────┤
│      BOTTOM NAV BAR        │
└────────────────────────────┘
```

3.2. Editor Layout

Desktop with AI Sidebar

```
┌─────────────────────────────────────────────────────┐
│                     HEADER                          │
├───────────────┬───────────────────────┬─────────────┤
│               │                       │             │
│   SIDEBAR     │     EDITOR AREA       │   AI        │
│   • Note List │     • Rich Text       │  SIDEBAR    │
│   • Search    │     • Toolbar         │ • Actions   │
│               │                       │ • History   │
└───────────────┴───────────────────────┴─────────────┘
```

4. Interaction Design

4.1. Animation Specifications

Micro-interactions

```tsx
// Button hover animation
const buttonHover = {
  scale: 1.02,
  transition: { duration: 0.2 }
};

// Page transitions
const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 }
};
```

Loading States

```tsx
// Skeleton loading
<Skeleton className="h-4 w-[250px]" />
<Skeleton className="h-4 w-[200px]" />

// Progress indicators
<Progress value={progress} className="w-[60px]" />
```

4.2. Gesture Specifications

Mobile Gestures

· Swipe left/right: Navigate between notes
· Pull to refresh: Refresh note list
· Long press: Context menu for notes
· Pinch to zoom: Scale text in editor (future)

Desktop Interactions

· Ctrl/Cmd + K: Global search
· Ctrl/Cmd + N: New note
· Ctrl/Cmd + S: Save note
· Ctrl/Cmd + J: Toggle AI sidebar

5. Responsive Design Rules

5.1. Breakpoint Behaviors

Mobile First (0px - 767px)

· Single column layout
· Bottom navigation
· Full-screen modals
· Swipe gestures enabled
· Touch-optimized button sizes (min 44px)

Tablet (768px - 1023px)

· Sidebar becomes collapsible
· Two-column layouts where appropriate
· Hover states disabled (touch primary)

Desktop (1024px+)

· Full sidebar navigation
· Multi-column grids
· Hover states and tooltips
· Keyboard shortcuts

5.2. Content Scaling

Text Scaling

```css
/* Base font sizes by breakpoint */
@media (min-width: 768px) {
  html { font-size: 17px; }
}

@media (min-width: 1024px) {
  html { font-size: 18px; }
}
```

Spacing Scaling

```css
/* Increased spacing on larger screens */
@media (min-width: 1024px) {
  .container {
    padding: var(--space-8);
  }
}
```

6. Accessibility Specifications

6.1. WCAG 2.1 AA Compliance

Color Contrast

· Normal text: 4.5:1 minimum contrast ratio
· Large text: 3:1 minimum contrast ratio
· Interactive elements: 3:1 minimum contrast ratio

Focus Management

```tsx
// Focus trap for modals
<FocusTrap>
  <Dialog>
    {/* Modal content */}
  </Dialog>
</FocusTrap>

// Skip navigation link
<a href="#main-content" className="skip-link">
  Skip to main content
</a>
```

Screen Reader Support

```tsx
// ARIA labels for AI features
<button
  aria-label="Summarize note content using AI"
  aria-describedby="summarize-help"
>
  <SparklesIcon />
</button>
<div id="summarize-help" className="sr-only">
  Creates a concise summary of your note content
</div>
```

6.2. Keyboard Navigation

Tab Order

1. Header navigation
2. Main content area
3. Sidebar (if open)
4. Footer actions

Shortcut Keys

```tsx
// Global keyboard shortcuts
useHotkeys('ctrl+n, cmd+n', () => createNote());
useHotkeys('ctrl+k, cmd+k', () => openSearch());
useHotkeys('ctrl+/, cmd+/', () => openAISidebar());
```

7. Iconography & Illustrations

7.1. Icon Sizes

```css
--icon-sm: 16px;
--icon-md: 20px;
--icon-lg: 24px;
--icon-xl: 32px;
```

7.2. Icon Usage

```tsx
// Action icons
<Button size="sm" variant="ghost">
  <EditIcon className="w-4 h-4" />
  Edit
</Button>

// Status icons
<Badge variant="success">
  <CheckCircleIcon className="w-3 h-3" />
  Saved
</Badge>
```

8. Dark Mode Specifications

8.1. Color Scheme Switching

```tsx
// CSS Custom Properties for dark mode
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: var(--gray-900);
    --text-primary: var(--gray-50);
    --border-primary: var(--gray-700);
  }
}
```

8.2. Dark Mode Palette

```css
/* Dark mode overrides */
.dark {
  --bg-primary: #111827;
  --bg-secondary: #1f2937;
  --bg-tertiary: #374151;
  --text-primary: #f9fafb;
  --text-secondary: #e5e7eb;
  --border-primary: #374151;
}
```

9. Performance & Optimization

9.1. Image Optimization

· Format: WebP with JPEG fallback
· Lazy loading: Intersection Observer
· Sizes attribute: Responsive breakpoints
· Placeholders: Blurhash or solid colors

9.2. Animation Performance

```tsx
// Hardware-accelerated transforms
const optimizedAnimation = {
  transform: "translate3d(0, 0, 0)",
  willChange: "transform"
};
```

10. Design Assets & Resources

10.1. Design Tool Files

· Figma: designs/intelligent-notepad.fig
· Adobe XD: designs/intelligent-notepad.xd
· Sketch: designs/intelligent-notepad.sketch

10.2. Asset Requirements

· Favicon: 32x32, 16x16 PNG
· App Icons: 512x512, 192x192 PNG
· Social Images: 1200x630 PNG
· Illustrations: SVG format preferred

---

Implementation Notes

1. Tailwind CSS is the primary styling solution
2. Shadcn/ui components form the base component library
3. Framer Motion handles all complex animations
4. CSS Custom Properties enable theme switching
5. Mobile-first responsive approach

This design system ensures consistent, accessible, and beautiful user interfaces across all platforms and devices.

```

This `design-specs.md` provides comprehensive design specifications covering:

1. **Complete design system** with tokens, colors, and typography
2. **Component specifications** for all UI elements
3. **Layout patterns** for all screen sizes
4. **Interaction design** with animations and gestures
5. **Accessibility standards** meeting WCAG guidelines
6. **Responsive design rules** for all breakpoints
7. **Dark mode implementation** specifications
8. **Performance optimization** guidelines

It serves as the single source of truth for all visual and interaction design decisions in the application.