import { useNavigate } from 'react-router-dom'
import { patientService } from '../services/api'
import PatientForm from '../components/PatientForm'

export default function CreatePatient() {
  const navigate = useNavigate()

  const handleSubmit = async (formData) => {
    try {
      const newPatient = await patientService.create(formData)
      alert('Paciente creado exitosamente')
      navigate(`/patients/${newPatient.id}`)
    } catch (error) {
      console.error('Error creating patient:', error)
      alert('Error al crear paciente: ' + error.message)
    }
  }

  const handleCancel = () => {
    navigate('/patients')
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Nuevo Paciente</h2>
          <button className="btn btn-secondary" onClick={handleCancel}>
            ← Volver
          </button>
        </div>
        <PatientForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </div>
    </div>
  )
}
