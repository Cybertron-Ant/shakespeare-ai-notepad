# Getting Started

This guide will help you set up Shakespeare AI Notepad for development on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm 9+** or **yarn** - Package manager
- **Git** - Version control
- **Supabase CLI** - Database management
- **Code Editor** - VS Code recommended

### Recommended VS Code Extensions

- TypeScript and JavaScript Language Features
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/shakespeare-ai-notepad.git
cd shakespeare-ai-notepad
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the environment template:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

# AI Services
VITE_GEMINI_API_KEY=your_gemini_api_key

# Application
VITE_APP_URL=http://localhost:5173
```

## Service Setup

### Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Install Supabase CLI**
   ```bash
   npm install -g supabase
   ```

3. **Initialize Supabase Locally** (Optional)
   ```bash
   supabase start
   ```

4. **Run Database Migrations**
   ```bash
   # For remote database
   supabase db push
   
   # For local database
   supabase db reset
   ```

5. **Generate TypeScript Types**
   ```bash
   npm run supabase:gen-types
   ```

### Clerk Authentication Setup

1. **Create a Clerk Application**
   - Go to [clerk.com](https://clerk.com)
   - Create a new application
   - Choose your authentication methods
   - Copy the publishable key

2. **Configure Authentication**
   - Add your domain to allowed origins
   - Set up social providers (optional)
   - Configure user profile fields

### Google Gemini API Setup

1. **Get API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key to your environment file

2. **Configure API Settings**
   - Set usage limits (optional)
   - Configure safety settings
   - Test API connectivity

## Development

### Start Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173)

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run type-check   # Run TypeScript compiler
npm run format       # Format code with Prettier

# Testing
npm run test         # Run unit tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage
npm run test:e2e     # Run end-to-end tests

# Database
npm run supabase:dev     # Start local Supabase
npm run supabase:stop    # Stop local Supabase
npm run supabase:reset   # Reset local database
npm run supabase:gen-types # Generate TypeScript types
```

## Project Structure

```
shakespeare-ai-notepad/
├── src/                    # Source code
│   ├── features/          # Feature modules
│   │   ├── auth/         # Authentication
│   │   ├── notes/        # Notes management
│   │   ├── ai/           # AI features
│   │   └── dashboard/    # Dashboard
│   ├── components/       # Shared components
│   │   ├── ui/          # UI components
│   │   └── layout/      # Layout components
│   ├── lib/             # Utilities
│   ├── stores/          # State management
│   ├── types/           # TypeScript types
│   └── hooks/           # Custom hooks
├── supabase/              # Database
│   ├── migrations/       # SQL migrations
│   └── functions/        # Edge functions
├── docs/                  # Documentation
├── tests/                 # Test files
└── public/               # Static assets
```

## Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes
# Write tests
# Update documentation

# Commit changes
git add .
git commit -m "feat: add your feature description"

# Push and create PR
git push origin feature/your-feature-name
```

### 2. Database Changes

```bash
# Create migration
supabase migration new your_migration_name

# Edit migration file in supabase/migrations/
# Apply migration
supabase db push

# Generate new types
npm run supabase:gen-types
```

### 3. Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test -- notes.test.ts

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e
```

## Common Issues

### Port Already in Use

If port 5173 is already in use:

```bash
# Kill process using port
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

### Supabase Connection Issues

1. Check your environment variables
2. Verify Supabase project is running
3. Check network connectivity
4. Validate API keys

### Clerk Authentication Issues

1. Verify publishable key is correct
2. Check allowed origins in Clerk dashboard
3. Ensure domain is properly configured
4. Check browser console for errors

### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear build cache
rm -rf dist .vite

# Run type check
npm run type-check
```

## Next Steps

1. **Explore the Codebase**
   - Review the feature modules
   - Understand the component structure
   - Check out the state management

2. **Read the Documentation**
   - [Architecture Overview](./architecture.md)
   - [API Documentation](./api.md)
   - [Code Standards](./code-standards.md)

3. **Start Contributing**
   - Pick an issue from GitHub
   - Follow the development workflow
   - Submit a pull request

## Getting Help

- **Documentation**: Check the [docs](./README.md) folder
- **Issues**: Open a [GitHub issue](https://github.com/your-username/shakespeare-ai-notepad/issues)
- **Discussions**: Join [GitHub Discussions](https://github.com/your-username/shakespeare-ai-notepad/discussions)
- **Discord**: Join our community server (link in README)

## Useful Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Supabase Documentation](https://supabase.com/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)