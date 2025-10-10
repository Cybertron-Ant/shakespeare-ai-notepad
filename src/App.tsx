import { Routes, Route, Navigate } from 'react-router-dom'
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'
import { Suspense } from 'react'

import { Layout } from '@/components/layout/layout'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

// Lazy load feature components
import { Dashboard } from '@/features/dashboard/components/dashboard'
import { NotesPage } from '@/features/notes/components/notes-page'
import { AIAssistant } from '@/features/ai/components/ai-assistant'
import { AuthPage } from '@/features/auth/components/auth-page'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Routes>
        {/* Public routes */}
        <Route
          path="/auth/*"
          element={
            <SignedOut>
              <AuthPage />
            </SignedOut>
          }
        />

        {/* Protected routes */}
        <Route
          path="/*"
          element={
            <SignedIn>
              <Layout>
                <Suspense fallback={<LoadingSpinner />}>
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/notes" element={<NotesPage />} />
                    <Route path="/notes/:id" element={<NotesPage />} />
                    <Route path="/ai" element={<AIAssistant />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </Suspense>
              </Layout>
            </SignedIn>
          }
        />

        {/* Fallback for unauthenticated users */}
        <Route
          path="*"
          element={
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          }
        />
      </Routes>
    </div>
  )
}

export default App