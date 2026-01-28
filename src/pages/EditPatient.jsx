import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { patientService } from '../services/api'
import PatientForm from '../components/PatientForm'

export default function EditPatient() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPatient()
  }, [id])

  const loadPatient = async () => {
    try {
      setLoading(true)
      const data = await patientService.getById(id)
      setPatient(data)
    } catch (error) {
      console.error('Error loading patient:', error)
      alert('Error al cargar paciente: ' + error.message)
      navigate('/patients')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    try {
      await patientService.update(id, formData)
      alert('Paciente actualizado exitosamente')
      navigate(`/patients/${id}`)
    } catch (error) {
      console.error('Error updating patient:', error)
      alert('Error al actualizar paciente: ' + error.message)
    }
  }

  const handleCancel = () => {
    navigate(`/patients/${id}`)
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando paciente...</p>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Editar Paciente</h2>
          <button className="btn btn-secondary" onClick={handleCancel}>
            ← Volver
          </button>
        </div>
        <PatientForm patient={patient} onSubmit={handleSubmit} onCancel={handleCancel} />
      </div>
    </div>
  )
}
