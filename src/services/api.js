import { supabase } from './supabase'

// Servicio para manejar todas las operaciones de pacientes
export const patientService = {
  // Obtener todos los pacientes
  async getAll() {
    const { data, error } = await supabase
      .from('patients')
      .select(`
        *,
        reports (*)
      `)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Obtener un paciente por ID
  async getById(id) {
    const { data, error } = await supabase
      .from('patients')
      .select(`
        *,
        reports (*)
      `)
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Crear nuevo paciente
  async create(patientData) {
    const { data, error } = await supabase
      .from('patients')
      .insert([patientData])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Actualizar paciente
  async update(id, patientData) {
    const { data, error } = await supabase
      .from('patients')
      .update(patientData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Eliminar paciente
  async delete(id) {
    const { error } = await supabase
      .from('patients')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  },

  // Buscar pacientes
  async search(query) {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .or(`name.ilike.%${query}%,medical_record.ilike.%${query}%`)
    
    if (error) throw error
    return data
  }
}

// Servicio para manejar reportes
export const reportService = {
  // Subir archivo PDF de reporte
  async uploadReport(patientId, file) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${patientId}_${Date.now()}.${fileExt}`
    const filePath = `reports/${fileName}`

    const { data, error } = await supabase.storage
      .from('patient-reports')
      .upload(filePath, file)

    if (error) throw error
    return filePath
  },

  // Crear registro de reporte en BD
  async create(reportData) {
    const { data, error } = await supabase
      .from('reports')
      .insert([reportData])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Obtener URL pública del reporte
  async getPublicUrl(filePath) {
    const { data } = supabase.storage
      .from('patient-reports')
      .getPublicUrl(filePath)
    
    return data.publicUrl
  },

  // Obtener reportes de un paciente
  async getByPatient(patientId) {
    const { data, error } = await supabase
      .from('reports')
      .select('*')
      .eq('patient_id', patientId)
      .order('exam_date', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Eliminar reporte
  async delete(id, filePath) {
    // Eliminar archivo del storage
    const { error: storageError } = await supabase.storage
      .from('patient-reports')
      .remove([filePath])

    if (storageError) throw storageError

    // Eliminar registro de la BD
    const { error } = await supabase
      .from('reports')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}
