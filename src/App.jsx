import { Routes, Route } from 'react-router-dom'
import WelcomeScreen from './screens/WelcomeScreen'
import MoodCheckIn from './screens/MoodCheckIn'
import PromptDisplay from './screens/PromptDisplay'
import JournalEntry from './screens/JournalEntry'
import EntryLog from './screens/EntryLog'

function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomeScreen />} />
      <Route path="/check-in" element={<MoodCheckIn />} />
      <Route path="/prompt" element={<PromptDisplay />} />
      <Route path="/write" element={<JournalEntry />} />
      <Route path="/entries" element={<EntryLog />} />
    </Routes>
  )
}

export default App
