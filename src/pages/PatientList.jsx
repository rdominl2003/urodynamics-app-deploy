import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { patientService } from '../services/api'

export default function PatientList() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    loadPatients()
  }, [])

  const loadPatients = async () => {
    try {
      setLoading(true)
      const data = await patientService.getAll()
      setPatients(data)
    } catch (error) {
      console.error('Error loading patients:', error)
      alert('Error al cargar pacientes: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Está seguro de eliminar este paciente?')) return

    try {
      await patientService.delete(id)
      setPatients(patients.filter(p => p.id !== id))
      alert('Paciente eliminado exitosamente')
    } catch (error) {
      console.error('Error deleting patient:', error)
      alert('Error al eliminar paciente: ' + error.message)
    }
  }

  const handleSearch = async (e) => {
    const query = e.target.value
    setSearchQuery(query)

    if (query.trim() === '') {
      loadPatients()
      return
    }

    try {
      const results = await patientService.search(query)
      setPatients(results)
    } catch (error) {
      console.error('Error searching:', error)
    }
  }

  const filteredPatients = patients.filter(patient =>
    patient.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.medical_record?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando pacientes...</p>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Gestión de Pacientes</h2>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/patients/new')}
          >
            ➕ Nuevo Paciente
          </button>
        </div>

        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por nombre o registro médico..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        {filteredPatients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <p>No hay pacientes registrados</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/patients/new')}
              style={{ marginTop: '1rem' }}
            >
              Crear Primer Paciente
            </button>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Fecha Nacimiento</th>
                  <th>Edad</th>
                  <th>Género</th>
                  <th>MR#</th>
                  <th>Médico</th>
                  <th>Reportes</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map(patient => (
                  <tr key={patient.id}>
                    <td>
                      <strong>{patient.name}</strong>
                    </td>
                    <td>{patient.date_of_birth || '-'}</td>
                    <td>{patient.age || '-'}</td>
                    <td>
                      {patient.gender === 'F' ? '👩 F' : patient.gender === 'M' ? '👨 M' : 'O'}
                    </td>
                    <td>
                      {patient.medical_record ? (
                        <span className="badge badge-primary">{patient.medical_record}</span>
                      ) : '-'}
                    </td>
                    <td>{patient.physician || '-'}</td>
                    <td>
                      {patient.reports?.length > 0 ? (
                        <span className="badge badge-success">
                          {patient.reports.length} {patient.reports.length === 1 ? 'reporte' : 'reportes'}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--gray-400)' }}>Sin reportes</span>
                      )}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => navigate(`/patients/${patient.id}`)}
                        >
                          👁️ Ver
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => navigate(`/patients/${patient.id}/edit`)}
                        >
                          ✏️ Editar
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(patient.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
