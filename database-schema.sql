-- =====================================================
-- SCRIPT SQL PARA CONFIGURAR LA BASE DE DATOS
-- Ejecuta este script en Supabase SQL Editor
-- =====================================================

-- Tabla de Pacientes
CREATE TABLE patients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Información básica
  name TEXT NOT NULL,
  date_of_birth DATE,
  age INTEGER,
  gender TEXT CHECK (gender IN ('F', 'M', 'O')),
  physician TEXT,
  clinic TEXT,
  medical_record TEXT,
  weight DECIMAL(5,2),
  
  -- Alergias
  allergy_g BOOLEAN DEFAULT false,
  allergy_z BOOLEAN DEFAULT false,
  allergy_p BOOLEAN DEFAULT false,
  allergy_a BOOLEAN DEFAULT false,
  allergy_d BOOLEAN DEFAULT false,
  allergy_other TEXT,
  
  -- Historial
  medications TEXT,
  medical_history TEXT,
  psychiatric_history TEXT,
  gynecological_history TEXT,
  
  -- Examen físico
  vulva_wnl BOOLEAN DEFAULT false,
  vulva_abnl BOOLEAN DEFAULT false,
  vagina_wnl BOOLEAN DEFAULT false,
  vagina_abnl BOOLEAN DEFAULT false,
  cystocele TEXT,
  rectocele TEXT,
  genital_prolapse TEXT,
  urethrocele TEXT,
  
  -- Resultados urodinámicos
  leak_point_pressure_result TEXT,
  urethral_closure_pressure_result TEXT,
  uroflowmetry_result TEXT,
  detrussor_instability TEXT,
  obstruction TEXT,
  detrussor_classification TEXT,
  urethra_classification TEXT,
  residual TEXT,
  
  -- Observaciones del examen
  pad_catheter TEXT,
  leakage TEXT,
  position TEXT,
  exam_date DATE,
  notes TEXT
);

-- Tabla de Reportes (PDFs del dispositivo)
CREATE TABLE reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  exam_date DATE,
  notes TEXT
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_patients_name ON patients(name);
CREATE INDEX idx_patients_medical_record ON patients(medical_record);
CREATE INDEX idx_patients_created_at ON patients(created_at DESC);
CREATE INDEX idx_reports_patient_id ON reports(patient_id);
CREATE INDEX idx_reports_exam_date ON reports(exam_date DESC);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = now();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patients
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Habilitar Row Level Security (RLS)
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- Políticas de acceso (permitir todo por ahora, personaliza según necesites)
-- IMPORTANTE: Esto permite acceso público. Para producción, configura autenticación.
CREATE POLICY "Allow all access to patients" ON patients
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all access to reports" ON reports
  FOR ALL USING (true) WITH CHECK (true);

-- =====================================================
-- CONFIGURACIÓN DE STORAGE BUCKET
-- =====================================================
-- Ve a Storage en Supabase y crea un bucket llamado: patient-reports
-- Configúralo como PÚBLICO para que los PDFs se puedan descargar
-- O ejecuta esto en SQL Editor:

INSERT INTO storage.buckets (id, name, public)
VALUES ('patient-reports', 'patient-reports', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de acceso al storage
CREATE POLICY "Allow all uploads" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'patient-reports');

CREATE POLICY "Allow all downloads" ON storage.objects
  FOR SELECT USING (bucket_id = 'patient-reports');

CREATE POLICY "Allow all deletes" ON storage.objects
  FOR DELETE USING (bucket_id = 'patient-reports');

-- =====================================================
-- ¡LISTO! Tu base de datos está configurada
-- =====================================================
