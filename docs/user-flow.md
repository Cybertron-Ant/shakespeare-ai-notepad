

```markdown
# User Flow Documentation

## Overview
This document defines the complete user journey through both the marketing website and the Intelligent Notepad application. It includes onboarding flows, core user journeys, and error handling scenarios.

## 1. Marketing Website & Landing Page Flow

### 1.1. Visitor Journey (Mermaid Diagram)

```mermaid
flowchart TD
    A[Landing Page Visitor] --> B[View Hero Section<br/>with Value Proposition]
    B --> C[Scroll Features<br/>AI Demo Showcase]
    C --> D[View Pricing<br/>Plans]
    D --> E{User Action}
    E -->|Sign Up| F[Clerk Sign Up Flow]
    E -->|Login| G[Clerk Login Flow]
    E -->|Try Demo| H[Interactive Demo<br/>Sandbox Environment]
    
    F --> I[Email Verification]
    G --> I
    H --> I
    
    I --> J[Onboarding Flow]
```

1.2. Landing Page Sections & Interactions

· Hero Section:
  · Clear value proposition: "AI-Powered Writing Assistant"
  · CTA: "Start Writing Free" / "View Demo"
  · Animated UI preview using Framer Motion
· Features Section:
  · Interactive demos of AI features (summarization, generation)
  · Hover effects showing UI transitions
· Pricing Section:
  · Clear tier comparison (Free, Pro, Enterprise)
  · Toggle monthly/annual pricing
· Testimonials & Use Cases:
  · Writer-specific success stories
  · Content creator case studies

2. Application Onboarding Flow

2.1. New User Registration (Mermaid Diagram)

```mermaid
flowchart TD
    A[Sign Up Form] --> B{Authentication Method}
    B -->|Email/Password| C[Email Verification]
    B -->|Social Login| D[OAuth Redirect & Consent]
    
    C --> E[Welcome Screen]
    D --> E
    
    E --> F[Profile Setup<br/>Optional]
    F --> G[AI Preferences<br/>Writing Style, Tone]
    G --> H[Interactive Tutorial<br/>Joyride Tour]
    H --> I[Dashboard<br/>With Sample Notes]
```

2.2. Onboarding Screens & Interactions

· Welcome Screen:
  · Quick app overview
  · "Skip Tutorial" option
· Profile Setup (Optional):
  · Avatar upload
  · Writing preferences
· AI Preferences:
  · Default tone selection (Professional, Creative, Casual)
  · Writing goals setup
· Interactive Tutorial:
  · Joyride tour highlighting key features
  · Hands-on note creation exercise
  · AI feature demonstration

3. Core User Journey - Note Creation & AI Enhancement

3.1. Primary Writing Flow (Mermaid Diagram)

```mermaid
flowchart LR
    A[Dashboard] --> B[Click + New Note]
    B --> C[Note Editor]
    C --> D{User Action}
    D -->|Write Content| E[Autosave<br/>Real-time]
    D -->|AI Assist| F[AI Sidebar<br/>Open]
    
    E --> G[Content Analysis<br/>Background]
    F --> H{AI Feature Selection}
    
    H -->|Summarize| I[Generate Summary]
    H -->|Expand| J[Add Content]
    H -->|Rewrite| K[Tone Adjustment]
    H -->|Tag| L[Auto-tagging]
    
    I --> M[Update Note<br/>Summary Field]
    J --> M
    K --> M
    L --> M
    
    M --> N[Real-time Update<br/>Dashboard Sync]
```

3.2. Editor Interactions

· Rich Text Editor:
  · Markdown support with live preview
  · Word count display with AI cost estimation
  · Auto-save status indicator
· AI Sidebar:
  · Context-aware AI suggestions
  · One-click apply buttons
  · Custom prompt input for specific requests
· Real-time Collaboration:
  · Multiple cursor support (future)
  · Version history access

4. AI Workspace Flow

4.1. Creative Generation Journey

```mermaid
flowchart TD
    A[AI Workspace] --> B[Enter Prompt<br/>or Topic]
    B --> C[Select Output Type<br/>Blog Post, Outline, Ideas]
    C --> D[Generate with Gemini]
    D --> E{Review Output}
    
    E -->|Satisfied| F[Insert to Note<br/>or Create New]
    E -->|Regenerate| D
    E -->|Refine| G[Add Refinement Prompt]
    
    G --> D
    F --> H[Note Editor<br/>with Generated Content]
```

5. Error Handling & Edge Cases

5.1. Authentication Errors

· Invalid Credentials: Clear error message with password reset option
· OAuth Failures: Fallback to email/password with helpful guidance
· Network Issues: Offline mode indication with retry mechanism

5.2. AI Service Errors

· API Rate Limits: Graceful degradation with queueing
· Content Policy Violations: Clear explanation and alternative suggestions
· Network Timeouts: Automatic retry with progress indicator

5.3. Offline Scenarios

· Note Creation: Local draft with sync queue
· AI Features: Disabled state with "Available Online" tooltip
· Data Sync: Background synchronization upon reconnection

6. User Permissions & Roles

6.1. User Types

· Free Tier:
  · Basic note creation and editing
  · Limited AI requests per day
  · Standard support
· Pro Tier:
  · Unlimited AI features
  · Advanced export options
  · Priority support
  · Custom templates
· Admin/Team (Future):
  · User management
  · Usage analytics
  · Billing management

6.2. Permission Matrix

Feature Free Pro Admin
Note Creation ✅ ✅ ✅
Basic AI Features 10/day Unlimited Unlimited
Advanced AI ❌ ✅ ✅
Templates Basic All All
Team Management ❌ ❌ ✅
Analytics Basic Advanced Full

7. Notification System

7.1. Notification Triggers

· Email Notifications:
  · Welcome email with getting started guide
  · Weekly writing statistics and insights
  · AI usage reports and optimization tips
· In-App Notifications:
  · AI processing complete
  · Collaboration invites (future)
  · Feature announcements
· Push Notifications (Mobile Future):
  · Daily writing reminders
  · Important updates

8. Alternative Flows

8.1. Guest Mode

· Limited functionality without account
· Local-only note storage
· Encouragement to sign up for persistence

8.2. Quick Note Capture

· Browser extension for quick note taking
· Mobile widget for instant capture
· Email-to-note functionality

8.3. Import/Export Flows

· Import from Evernote, Notion, Google Docs
· Export to PDF, Markdown, Word
· Bulk operations for note management

9. Success Metrics & Analytics

9.1. Key User Flow Metrics

· Onboarding Completion Rate: % of users completing tutorial
· Feature Adoption: AI usage frequency per user
· Retention: 7-day and 30-day active users
· Conversion: Free to Pro upgrade rate

9.2. Flow Optimization Points

· Drop-off Detection: Identify where users abandon flows
· A/B Testing: Landing page CTAs and onboarding steps
· User Feedback: In-app satisfaction surveys

This comprehensive user flow documentation ensures a seamless experience from initial discovery through advanced feature usage, with appropriate handling of all edge cases and error scenarios.

```

This `user-flow.md` document now completes the full documentation set. It specifically addresses:

1. **The SaaS Landing Page** with marketing funnel and conversion paths
2. **Complete application onboarding** from signup to first use
3. **Core writing and AI workflows** that differentiate your product
4. **Error handling and edge cases** for robust user experience
5. **Multi-tier user permissions** supporting your SaaS business model

The entire project documentation is now complete and ready for development handoff!