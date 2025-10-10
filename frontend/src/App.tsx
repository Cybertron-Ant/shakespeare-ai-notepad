import React, { useEffect, useState } from 'react';
import { Layout, ToastContainer } from './components';
import { DashboardView } from './features/dashboard';
import { NotesList, NoteEditor } from './features/notes';
import { SignInForm, SignUpForm, AuthGuard, useAuth } from './features/auth';
import { useUIStore, useNotesStore } from './stores';
import './App.css';

type AppView = 'dashboard' | 'notes' | 'signin' | 'signup';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const { isSignedIn, isLoading: authLoading } = useAuth();
  const { toasts, removeToast } = useUIStore();
  const { selectedNote, setSelectedNote } = useNotesStore();

  // Handle authentication state changes
  useEffect(() => {
    if (!authLoading) {
      if (!isSignedIn && currentView !== 'signin' && currentView !== 'signup') {
        setCurrentView('signin');
      } else if (isSignedIn && (currentView === 'signin' || currentView === 'signup')) {
        setCurrentView('dashboard');
      }
    }
  }, [isSignedIn, authLoading, currentView]);

  // Show loading screen while auth is initializing
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Shakespeare AI</h2>
          <p className="text-gray-600">Initializing your writing workspace...</p>
        </div>
      </div>
    );
  }

  // Authentication views
  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-md w-full space-y-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🎭</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Shakespeare AI Notepad
              </h2>
              <p className="text-gray-600">
                Your intelligent writing companion powered by AI
              </p>
            </div>

            {currentView === 'signin' ? (
              <SignInForm
                onSuccess={() => setCurrentView('dashboard')}
                onSwitchToSignUp={() => setCurrentView('signup')}
              />
            ) : (
              <SignUpForm
                onSuccess={() => setCurrentView('dashboard')}
                onSwitchToSignIn={() => setCurrentView('signin')}
              />
            )}
          </div>
        </div>
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </div>
    );
  }

  // Main application views
  const renderMainContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      
      case 'notes':
        return (
          <div className="flex h-screen">
            <NotesList
              notes={[]} // This would come from the notes store
              selectedNote={selectedNote}
              onSelectNote={setSelectedNote}
              onCreateNote={() => {
                // Handle create note
                console.log('Create new note');
              }}
              onToggleFavorite={(noteId) => {
                // Handle toggle favorite
                console.log('Toggle favorite:', noteId);
              }}
              onToggleArchive={(noteId) => {
                // Handle toggle archive
                console.log('Toggle archive:', noteId);
              }}
              onDeleteNote={(noteId) => {
                // Handle delete note
                console.log('Delete note:', noteId);
              }}
            />
            <NoteEditor
              note={selectedNote}
              onTitleChange={(title) => {
                // Handle title change
                console.log('Title changed:', title);
              }}
              onContentChange={(content) => {
                // Handle content change
                console.log('Content changed:', content);
              }}
              onTagsChange={(tags) => {
                // Handle tags change
                console.log('Tags changed:', tags);
              }}
              onSave={() => {
                // Handle save
                console.log('Save note');
              }}
            />
          </div>
        );
      
      default:
        return <DashboardView />;
    }
  };

  return (
    <AuthGuard>
      <Layout currentPage={currentView === 'notes' ? 'notes' : 'dashboard'}>
        {/* Navigation Handler */}
        <div className="hidden">
          <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
          <button onClick={() => setCurrentView('notes')}>Notes</button>
        </div>

        {/* Main Content */}
        {renderMainContent()}
      </Layout>
      
      {/* Global Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </AuthGuard>
  );
}

export default App;