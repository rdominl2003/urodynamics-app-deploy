import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { patientService, reportService } from '../services/api'

export default function PatientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploadingReport, setUploadingReport] = useState(false)

  useEffect(() => {
    loadPatientData()
  }, [id])

  const loadPatientData = async () => {
    try {
      setLoading(true)
      const data = await patientService.getById(id)
      setPatient(data)
      setReports(data.reports || [])
    } catch (error) {
      console.error('Error loading patient:', error)
      alert('Error al cargar datos del paciente: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validar que sea PDF
    if (!file.type.includes('pdf')) {
      alert('Solo se permiten archivos PDF')
      return
    }

    try {
      setUploadingReport(true)

      // Subir archivo a Supabase Storage
      const filePath = await reportService.uploadReport(id, file)

      // Crear registro en la base de datos
      const reportData = {
        patient_id: id,
        file_path: filePath,
        file_name: file.name,
        exam_date: new Date().toISOString().split('T')[0]
      }

      const newReport = await reportService.create(reportData)
      setReports([...reports, newReport])
      alert('Reporte subido exitosamente')
    } catch (error) {
      console.error('Error uploading report:', error)
      alert('Error al subir reporte: ' + error.message)
    } finally {
      setUploadingReport(false)
      e.target.value = '' // Reset input
    }
  }

  const handleDeleteReport = async (report) => {
    if (!confirm('¿Está seguro de eliminar este reporte?')) return

    try {
      await reportService.delete(report.id, report.file_path)
      setReports(reports.filter(r => r.id !== report.id))
      alert('Reporte eliminado exitosamente')
    } catch (error) {
      console.error('Error deleting report:', error)
      alert('Error al eliminar reporte: ' + error.message)
    }
  }

  const handleViewReport = async (report) => {
    try {
      const url = await reportService.getPublicUrl(report.file_path)
      window.open(url, '_blank')
    } catch (error) {
      console.error('Error viewing report:', error)
      alert('Error al abrir reporte: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando datos del paciente...</p>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>Paciente no encontrado</p>
          <button className="btn btn-primary" onClick={() => navigate('/patients')}>
            Volver a la lista
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">{patient.name}</h2>
            <p style={{ color: 'var(--gray-500)', marginTop: '0.25rem' }}>
              MR#: {patient.medical_record || 'N/A'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              className="btn btn-secondary"
              onClick={() => navigate(`/patients/${id}/edit`)}
            >
              ✏️ Editar
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/patients')}
            >
              ← Volver
            </button>
          </div>
        </div>

        {/* Información Básica */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>
            Información del Paciente
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <InfoField label="Fecha de Nacimiento" value={patient.date_of_birth} />
            <InfoField label="Edad" value={patient.age} />
            <InfoField label="Género" value={patient.gender === 'F' ? 'Femenino' : patient.gender === 'M' ? 'Masculino' : 'Otro'} />
            <InfoField label="Médico" value={patient.physician} />
            <InfoField label="Clínica" value={patient.clinic} />
            <InfoField label="Peso" value={patient.weight ? `${patient.weight} kg` : null} />
          </div>
        </div>

        {/* Alergias */}
        {(patient.allergy_g || patient.allergy_z || patient.allergy_p || patient.allergy_a || patient.allergy_d || patient.allergy_other) && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>
              Alergias
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {patient.allergy_g && <span className="badge badge-primary">G</span>}
              {patient.allergy_z && <span className="badge badge-primary">Z</span>}
              {patient.allergy_p && <span className="badge badge-primary">P</span>}
              {patient.allergy_a && <span className="badge badge-primary">A</span>}
              {patient.allergy_d && <span className="badge badge-primary">D</span>}
              {patient.allergy_other && <span className="badge badge-primary">{patient.allergy_other}</span>}
            </div>
          </div>
        )}

        {/* Historial */}
        {(patient.medications || patient.medical_history || patient.psychiatric_history || patient.gynecological_history) && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>
              Historial Médico
            </h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {patient.medications && <InfoField label="Medicamentos" value={patient.medications} multiline />}
              {patient.medical_history && <InfoField label="Historial Médico" value={patient.medical_history} multiline />}
              {patient.psychiatric_history && <InfoField label="Historial Psiquiátrico" value={patient.psychiatric_history} multiline />}
              {patient.gynecological_history && <InfoField label="Historial Ginecológico" value={patient.gynecological_history} multiline />}
            </div>
          </div>
        )}

        {/* Resultados Urodinámicos */}
        {(patient.leak_point_pressure_result || patient.urethral_closure_pressure_result || patient.uroflowmetry_result) && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>
              Resultados Urodinámicos
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <InfoField label="Leak Point Pressure" value={patient.leak_point_pressure_result} />
              <InfoField label="Urethral Closure Pressure" value={patient.urethral_closure_pressure_result} />
              <InfoField label="Uroflowmetry" value={patient.uroflowmetry_result} />
              <InfoField label="Detrussor Instability" value={patient.detrussor_instability} />
              <InfoField label="Obstruction" value={patient.obstruction} />
              <InfoField label="Residual" value={patient.residual} />
            </div>
          </div>
        )}

        {/* Notas */}
        {patient.notes && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>
              Notas Adicionales
            </h3>
            <p style={{ color: 'var(--gray-600)', lineHeight: '1.6' }}>{patient.notes}</p>
          </div>
        )}
      </div>

      {/* Reportes */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Reportes Urodinámicos</h3>
          <div>
            <input
              type="file"
              id="report-upload"
              accept=".pdf"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
              disabled={uploadingReport}
            />
            <label htmlFor="report-upload" className="btn btn-primary" style={{ cursor: uploadingReport ? 'not-allowed' : 'pointer' }}>
              {uploadingReport ? '⏳ Subiendo...' : '📄 Subir Reporte PDF'}
            </label>
          </div>
        </div>

        {reports.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <p>No hay reportes cargados para este paciente</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {reports.map(report => (
              <div
                key={report.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  backgroundColor: 'var(--gray-50)',
                  borderRadius: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontWeight: 500 }}>{report.file_name}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>
                    Fecha: {report.exam_date || 'N/A'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => handleViewReport(report)}
                  >
                    👁️ Ver
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteReport(report)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Componente auxiliar para mostrar información
function InfoField({ label, value, multiline }) {
  if (!value) return null
  
  return (
    <div>
      <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--gray-500)', marginBottom: '0.25rem' }}>
        {label}
      </div>
      <div style={{ color: 'var(--gray-700)', ...(multiline && { lineHeight: '1.6' }) }}>
        {value}
      </div>
    </div>
  )
}
