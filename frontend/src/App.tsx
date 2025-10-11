import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LandingPage } from './components/landing/LandingPage'
import { AuthPage } from './features/auth/components/AuthPage'
import { DashboardPage } from './features/dashboard/components/DashboardPage'
import { EditorPage } from './features/editor/components/EditorPage'
import { AIWorkspacePage } from './features/ai-workspace/components/AIWorkspacePage'
import { ProfilePage } from './features/profile/components/ProfilePage'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/editor/:noteId?" element={<EditorPage />} />
          <Route path="/ai-workspace" element={<AIWorkspacePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App