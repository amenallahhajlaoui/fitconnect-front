import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import TrainingPlan from './pages/TrainingPlan'
import Coaches from './pages/Coaches'
import Community from './pages/Community'
import Onboarding from './pages/Onboarding'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, overflowY: 'auto', padding: '32px', background: '#f9fafb' }}>
          <Routes>
            <Route path="/"           element={<Dashboard />}    />
            <Route path="/plan"       element={<TrainingPlan />} />
            <Route path="/coaches"    element={<Coaches />}      />
            <Route path="/community"  element={<Community />}    />
            <Route path="/onboarding" element={<Onboarding />}   />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}