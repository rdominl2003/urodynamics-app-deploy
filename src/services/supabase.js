import { createClient } from '@supabase/supabase-js'

// INSTRUCCIONES: 
// 1. Ve a https://supabase.com y crea una cuenta gratis
// 2. Crea un nuevo proyecto
// 3. Ve a Project Settings > API
// 4. Copia tu Project URL y anon/public key
// 5. Reemplaza los valores abajo

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
