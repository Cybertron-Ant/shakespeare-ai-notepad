import { SignIn, SignUp } from '@clerk/clerk-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Shakespeare AI Notepad
          </h1>
          <p className="text-muted-foreground">
            Your intelligent writing companion
          </p>
        </div>

        {/* Auth Component */}
        <div className="bg-card rounded-lg shadow-lg p-6">
          {isSignUp ? (
            <SignUp 
              appearance={{
                elements: {
                  rootBox: 'w-full',
                  card: 'shadow-none border-0 bg-transparent'
                }
              }}
            />
          ) : (
            <SignIn 
              appearance={{
                elements: {
                  rootBox: 'w-full',
                  card: 'shadow-none border-0 bg-transparent'
                }
              }}
            />
          )}
          
          {/* Toggle */}
          <div className="mt-6 text-center">
            <Button
              variant="link"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm"
            >
              {isSignUp 
                ? 'Already have an account? Sign in' 
                : "Don't have an account? Sign up"
              }
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 gap-4 text-center">
          <div className="text-sm text-muted-foreground">
            ✨ AI-powered writing assistance
          </div>
          <div className="text-sm text-muted-foreground">
            🔒 Secure cloud sync
          </div>
          <div className="text-sm text-muted-foreground">
            📱 Works offline
          </div>
        </div>
      </div>
    </div>
  )
}