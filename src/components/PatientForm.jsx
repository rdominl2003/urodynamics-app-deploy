import { useState, useEffect } from 'react'

export default function PatientForm({ patient, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    date_of_birth: '',
    age: '',
    gender: 'F',
    physician: '',
    clinic: '',
    medical_record: '',
    weight: '',
    // Alergias
    allergy_g: false,
    allergy_z: false,
    allergy_p: false,
    allergy_a: false,
    allergy_d: false,
    allergy_other: '',
    // Historial
    medications: '',
    medical_history: '',
    psychiatric_history: '',
    gynecological_history: '',
    // Examen físico
    vulva_wnl: false,
    vulva_abnl: false,
    vagina_wnl: false,
    vagina_abnl: false,
    cystocele: '',
    rectocele: '',
    genital_prolapse: '',
    urethrocele: '',
    // Pruebas urodinámicas
    leak_point_pressure_result: '',
    urethral_closure_pressure_result: '',
    uroflowmetry_result: '',
    detrussor_instability: '',
    obstruction: '',
    detrussor_classification: '',
    urethra_classification: '',
    residual: '',
    // Observaciones del paciente
    pad_catheter: '',
    leakage: '',
    position: '',
    // Metadata
    exam_date: '',
    notes: ''
  })

  useEffect(() => {
    if (patient) {
      setFormData(patient)
    }
  }, [patient])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="patient-form">
      {/* Información Básica */}
      <div className="card">
        <h3 className="card-title">Información del Paciente</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Nombre del Paciente *</label>
            <input
              type="text"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Fecha de Nacimiento *</label>
            <input
              type="date"
              name="date_of_birth"
              className="form-input"
              value={formData.date_of_birth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Edad</label>
            <input
              type="number"
              name="age"
              className="form-input"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Género</label>
            <select
              name="gender"
              className="form-select"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="F">Femenino</option>
              <option value="M">Masculino</option>
              <option value="O">Otro</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Médico</label>
            <input
              type="text"
              name="physician"
              className="form-input"
              value={formData.physician}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Clínica</label>
            <input
              type="text"
              name="clinic"
              className="form-input"
              value={formData.clinic}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">MR# (Registro Médico)</label>
            <input
              type="text"
              name="medical_record"
              className="form-input"
              value={formData.medical_record}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Peso (kg)</label>
            <input
              type="number"
              name="weight"
              className="form-input"
              value={formData.weight}
              onChange={handleChange}
              step="0.1"
            />
          </div>
        </div>
      </div>

      {/* Alergias */}
      <div className="card">
        <h3 className="card-title">Alergias</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="allergy_g"
                checked={formData.allergy_g}
                onChange={handleChange}
              />
              <span>G</span>
            </label>
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="allergy_z"
                checked={formData.allergy_z}
                onChange={handleChange}
              />
              <span>Z</span>
            </label>
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="allergy_p"
                checked={formData.allergy_p}
                onChange={handleChange}
              />
              <span>P</span>
            </label>
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="allergy_a"
                checked={formData.allergy_a}
                onChange={handleChange}
              />
              <span>A</span>
            </label>
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                name="allergy_d"
                checked={formData.allergy_d}
                onChange={handleChange}
              />
              <span>D</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Otras Alergias</label>
          <input
            type="text"
            name="allergy_other"
            className="form-input"
            value={formData.allergy_other}
            onChange={handleChange}
            placeholder="Especificar otras alergias"
          />
        </div>
      </div>

      {/* Historial Médico */}
      <div className="card">
        <h3 className="card-title">Historial Médico</h3>
        
        <div className="form-group">
          <label className="form-label">Medicamentos Actuales</label>
          <textarea
            name="medications"
            className="form-textarea"
            value={formData.medications}
            onChange={handleChange}
            placeholder="Medicamentos que toma actualmente"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Historial Médico Previo</label>
          <textarea
            name="medical_history"
            className="form-textarea"
            value={formData.medical_history}
            onChange={handleChange}
            placeholder="Enfermedades, cirugías previas, etc."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Historial Psiquiátrico</label>
          <textarea
            name="psychiatric_history"
            className="form-textarea"
            value={formData.psychiatric_history}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Historial Ginecológico</label>
          <textarea
            name="gynecological_history"
            className="form-textarea"
            value={formData.gynecological_history}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Examen Físico */}
      <div className="card">
        <h3 className="card-title">Examen Físico</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Vulva</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="vulva_wnl"
                  checked={formData.vulva_wnl}
                  onChange={handleChange}
                />
                <span>WNL</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="vulva_abnl"
                  checked={formData.vulva_abnl}
                  onChange={handleChange}
                />
                <span>ABNL</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Vagina</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="vagina_wnl"
                  checked={formData.vagina_wnl}
                  onChange={handleChange}
                />
                <span>WNL</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="vagina_abnl"
                  checked={formData.vagina_abnl}
                  onChange={handleChange}
                />
                <span>ABNL</span>
              </label>
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Cistocele</label>
            <input
              type="text"
              name="cystocele"
              className="form-input"
              value={formData.cystocele}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Rectocele</label>
            <input
              type="text"
              name="rectocele"
              className="form-input"
              value={formData.rectocele}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Prolapso Genital</label>
            <input
              type="text"
              name="genital_prolapse"
              className="form-input"
              value={formData.genital_prolapse}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Uretrocele</label>
            <input
              type="text"
              name="urethrocele"
              className="form-input"
              value={formData.urethrocele}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* Pruebas Urodinámicas */}
      <div className="card">
        <h3 className="card-title">Resultados de Pruebas Urodinámicas</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Leak Point Pressure</label>
            <input
              type="text"
              name="leak_point_pressure_result"
              className="form-input"
              value={formData.leak_point_pressure_result}
              onChange={handleChange}
              placeholder="ej: 119-177 cmH2O"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Urethral Closure Pressure</label>
            <input
              type="text"
              name="urethral_closure_pressure_result"
              className="form-input"
              value={formData.urethral_closure_pressure_result}
              onChange={handleChange}
              placeholder="ej: aux 30-4 u/b"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Uroflowmetry</label>
            <input
              type="text"
              name="uroflowmetry_result"
              className="form-input"
              value={formData.uroflowmetry_result}
              onChange={handleChange}
              placeholder="ej: rhyme 30-25"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Detrussor Instability</label>
            <select
              name="detrussor_instability"
              className="form-select"
              value={formData.detrussor_instability}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option>
              <option value="Yes">Sí</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Obstruction</label>
            <select
              name="obstruction"
              className="form-select"
              value={formData.obstruction}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option>
              <option value="Yes">Sí</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Detrussor Classification</label>
            <input
              type="text"
              name="detrussor_classification"
              className="form-input"
              value={formData.detrussor_classification}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Urethra Classification</label>
            <input
              type="text"
              name="urethra_classification"
              className="form-input"
              value={formData.urethra_classification}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Residual</label>
          <input
            type="text"
            name="residual"
            className="form-input"
            value={formData.residual}
            onChange={handleChange}
            placeholder="ej: 5ui / uci - tipsurdelity"
          />
        </div>
      </div>

      {/* Observaciones del Paciente */}
      <div className="card">
        <h3 className="card-title">Observaciones del Examen</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Pad Catheter</label>
            <input
              type="text"
              name="pad_catheter"
              className="form-input"
              value={formData.pad_catheter}
              onChange={handleChange}
              placeholder="ej: Vaginal"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Leakage</label>
            <input
              type="text"
              name="leakage"
              className="form-input"
              value={formData.leakage}
              onChange={handleChange}
              placeholder="ej: With Sensation"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Position</label>
            <input
              type="text"
              name="position"
              className="form-input"
              value={formData.position}
              onChange={handleChange}
              placeholder="ej: Semi-recumbent"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Fecha del Examen</label>
          <input
            type="date"
            name="exam_date"
            className="form-input"
            value={formData.exam_date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Notas Adicionales</label>
          <textarea
            name="notes"
            className="form-textarea"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Cualquier observación adicional"
          />
        </div>
      </div>

      {/* Acciones del formulario */}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary">
          {patient ? 'Actualizar Paciente' : 'Crear Paciente'}
        </button>
      </div>
    </form>
  )
}
