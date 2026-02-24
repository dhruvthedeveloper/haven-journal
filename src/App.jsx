import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/auth/ProtectedRoute'
import LoginScreen from './screens/LoginScreen'
import RegisterScreen from './screens/RegisterScreen'
import WelcomeScreen from './screens/WelcomeScreen'
import MoodCheckIn from './screens/MoodCheckIn'
import PromptDisplay from './screens/PromptDisplay'
import JournalEntry from './screens/JournalEntry'
import EntryLog from './screens/EntryLog'

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />

      {/* Protected routes */}
      <Route path="/" element={<ProtectedRoute><WelcomeScreen /></ProtectedRoute>} />
      <Route path="/check-in" element={<ProtectedRoute><MoodCheckIn /></ProtectedRoute>} />
      <Route path="/prompt" element={<ProtectedRoute><PromptDisplay /></ProtectedRoute>} />
      <Route path="/write" element={<ProtectedRoute><JournalEntry /></ProtectedRoute>} />
      <Route path="/entries" element={<ProtectedRoute><EntryLog /></ProtectedRoute>} />
    </Routes>
  )
}

export default App
