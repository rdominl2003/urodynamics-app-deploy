import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import PatientList from './pages/PatientList'
import PatientDetail from './pages/PatientDetail'
import CreatePatient from './pages/CreatePatient'
import EditPatient from './pages/EditPatient'
import './index.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-content">
            <h1>🏥 Sistema Urodinámico</h1>
            <nav>
              <Link to="/patients">Pacientes</Link>
            </nav>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/patients" replace />} />
          <Route path="/patients" element={<PatientList />} />
          <Route path="/patients/new" element={<CreatePatient />} />
          <Route path="/patients/:id" element={<PatientDetail />} />
          <Route path="/patients/:id/edit" element={<EditPatient />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
