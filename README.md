# 🏥 Sistema de Gestión Urodinámica

Sistema web profesional para registrar y gestionar información de pacientes y resultados de pruebas urodinámicas.

## 📋 Características

- ✅ CRUD completo de pacientes
- ✅ Formulario con todos los campos clínicos necesarios
- ✅ Upload y visualización de reportes PDF
- ✅ Búsqueda de pacientes
- ✅ Base de datos PostgreSQL en la nube (Supabase)
- ✅ Diseño responsivo y profesional
- ✅ Fácil de escalar y mantener

## 🚀 Guía de Instalación Completa

### Paso 1: Instalar Software Necesario

#### 1.1 Instalar Node.js
1. Ve a https://nodejs.org
2. Descarga la versión **LTS** (recomendada)
3. Ejecuta el instalador y sigue las instrucciones
4. Verifica la instalación abriendo una terminal y ejecutando:
   ```bash
   node --version
   npm --version
   ```

#### 1.2 Instalar Visual Studio Code (Opcional pero recomendado)
1. Ve a https://code.visualstudio.com
2. Descarga e instala
3. Instala estas extensiones útiles:
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter

### Paso 2: Configurar Supabase (Base de Datos)

#### 2.1 Crear cuenta en Supabase
1. Ve a https://supabase.com
2. Haz clic en "Start your project"
3. Regístrate con GitHub, Google, o email

#### 2.2 Crear un nuevo proyecto
1. Haz clic en "New Project"
2. Dale un nombre: `urodynamics-db` (o el que prefieras)
3. Crea una contraseña segura (¡guárdala!)
4. Selecciona una región cercana a tu ubicación
5. Haz clic en "Create new project"
6. Espera 2-3 minutos mientras se crea el proyecto

#### 2.3 Configurar la Base de Datos
1. En el menú lateral, ve a **SQL Editor**
2. Haz clic en **+ New Query**
3. Copia y pega TODO el contenido del archivo `database-schema.sql`
4. Haz clic en **Run** (o presiona Ctrl/Cmd + Enter)
5. Deberías ver: "Success. No rows returned"

#### 2.4 Configurar Storage para PDFs
1. En el menú lateral, ve a **Storage**
2. Haz clic en **Create a new bucket**
3. Nombre: `patient-reports`
4. Marca como **Public bucket** ✅
5. Haz clic en **Create bucket**

#### 2.5 Obtener las credenciales
1. Ve a **Project Settings** (icono de engranaje abajo a la izquierda)
2. Ve a **API**
3. Copia estos dos valores:
   - **Project URL** (parecido a: https://xxx.supabase.co)
   - **anon/public key** (una clave larga)

### Paso 3: Configurar el Proyecto

#### 3.1 Descargar el proyecto
1. Extrae el archivo ZIP en una carpeta de tu elección
2. Abre esa carpeta

#### 3.2 Configurar variables de entorno
1. Crea un archivo llamado `.env` en la raíz del proyecto
2. Copia el contenido de `.env.example` y pégalo en `.env`
3. Reemplaza los valores con tus credenciales de Supabase:
   ```
   VITE_SUPABASE_URL=https://tuprojecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu_clave_anon_aqui
   ```

#### 3.3 Instalar dependencias
1. Abre una terminal en la carpeta del proyecto
   - En Windows: Shift + clic derecho en la carpeta → "Abrir PowerShell aquí"
   - En Mac/Linux: clic derecho → "Abrir en Terminal"
2. Ejecuta:
   ```bash
   npm install
   ```
3. Espera a que se instalen todas las dependencias (puede tomar 2-3 minutos)

### Paso 4: Ejecutar la Aplicación

```bash
npm run dev
```

La aplicación se abrirá automáticamente en tu navegador en: http://localhost:3000

¡Listo! Ya puedes empezar a usar la aplicación.

## 📱 Uso de la Aplicación

### Crear un Paciente
1. Haz clic en "Nuevo Paciente"
2. Llena el formulario con la información del paciente
3. Haz clic en "Crear Paciente"

### Ver Detalles de un Paciente
1. En la lista de pacientes, haz clic en "Ver"
2. Verás toda la información del paciente

### Subir Reportes PDF
1. Entra a los detalles de un paciente
2. Haz clic en "Subir Reporte PDF"
3. Selecciona el archivo PDF (las 5 páginas del reporte del dispositivo)
4. El PDF se guardará y podrás verlo en cualquier momento

### Buscar Pacientes
- Usa la barra de búsqueda en la lista de pacientes
- Busca por nombre o número de registro médico

### Editar un Paciente
1. En la lista o en los detalles, haz clic en "Editar"
2. Modifica los campos necesarios
3. Guarda los cambios

### Eliminar un Paciente
1. En la lista, haz clic en el botón de eliminar (🗑️)
2. Confirma la eliminación

## 🌐 Desplegar en Internet (Hosting Gratis)

### Opción 1: Vercel (Recomendado)

1. **Sube tu código a GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
   - Crea un repositorio en https://github.com
   - Sigue las instrucciones para subir tu código

2. **Despliega en Vercel**:
   - Ve a https://vercel.com
   - Regístrate con GitHub
   - Haz clic en "New Project"
   - Importa tu repositorio
   - Agrega tus variables de entorno:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   - Haz clic en "Deploy"
   - En 2 minutos tendrás tu app en línea

3. **Tu URL será algo como**: `tu-app.vercel.app`

### Opción 2: Netlify

Similar a Vercel:
1. Ve a https://netlify.com
2. Conecta con GitHub
3. Selecciona tu repositorio
4. Agrega las variables de entorno
5. Deploy

## 💻 Estructura del Proyecto

```
urodynamics-app/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   └── PatientForm.jsx  # Formulario de pacientes
│   ├── pages/               # Páginas de la aplicación
│   │   ├── PatientList.jsx  # Lista de pacientes
│   │   ├── PatientDetail.jsx# Detalles del paciente
│   │   ├── CreatePatient.jsx# Crear paciente
│   │   └── EditPatient.jsx  # Editar paciente
│   ├── services/            # Lógica de negocio
│   │   ├── supabase.js      # Cliente de Supabase
│   │   └── api.js           # Funciones de API
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── database-schema.sql      # Schema de la BD
├── package.json             # Dependencias
└── README.md                # Este archivo
```

## 🔧 Cómo Agregar Nuevas Funcionalidades

### Agregar un nuevo campo al formulario

1. **Actualiza el schema de BD** (`database-schema.sql`):
   ```sql
   ALTER TABLE patients ADD COLUMN nuevo_campo TEXT;
   ```
   Ejecuta esto en Supabase SQL Editor

2. **Actualiza el formulario** (`src/components/PatientForm.jsx`):
   ```jsx
   // Agrega el campo al estado inicial
   const [formData, setFormData] = useState({
     ...campos_existentes,
     nuevo_campo: ''
   })

   // Agrega el input en el JSX
   <div className="form-group">
     <label className="form-label">Nuevo Campo</label>
     <input
       type="text"
       name="nuevo_campo"
       className="form-input"
       value={formData.nuevo_campo}
       onChange={handleChange}
     />
   </div>
   ```

3. **Actualiza la vista de detalles** si es necesario

### Agregar una nueva página

1. Crea el componente en `src/pages/TuNuevaPagina.jsx`
2. Agrega la ruta en `src/App.jsx`:
   ```jsx
   <Route path="/tu-ruta" element={<TuNuevaPagina />} />
   ```
3. Agrega un link en la navegación si es necesario

## 🎨 Personalizar Estilos

Los estilos están en `src/index.css`. Puedes cambiar:
- Colores principales (variables CSS en `:root`)
- Tamaños de fuente
- Espaciados
- Etc.

## 🔐 Seguridad

**IMPORTANTE**: Esta configuración inicial tiene acceso público para facilitar el desarrollo.

Para producción:
1. Activa autenticación en Supabase
2. Configura Row Level Security (RLS) apropiadamente
3. Limita las políticas de acceso
4. Considera agregar roles de usuario

## 📦 Comprar un Dominio

### Opciones recomendadas:
1. **Namecheap** (https://namecheap.com)
   - Busca tu dominio (.com, .net, .app, etc.)
   - Precios: $8-15/año
   - Proceso de compra simple

2. **Porkbun** (https://porkbun.com)
   - Más barato
   - Precios: $3-10/año

### Conectar dominio a Vercel/Netlify:
1. Ve a tu proyecto en Vercel/Netlify
2. Settings → Domains
3. Add domain
4. Sigue las instrucciones para actualizar DNS

## 🆘 Solución de Problemas Comunes

### Error: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de conexión a Supabase
- Verifica que las credenciales en `.env` sean correctas
- Asegúrate que el proyecto de Supabase esté activo

### Los PDFs no se suben
- Verifica que el bucket `patient-reports` exista
- Confirma que esté configurado como público

### Cambios no se reflejan
- Detén el servidor (Ctrl+C)
- Ejecuta `npm run dev` de nuevo

## 📚 Recursos Adicionales

- **Documentación React**: https://react.dev
- **Documentación Supabase**: https://supabase.com/docs
- **Documentación Vite**: https://vitejs.dev
- **Guía de CSS**: https://developer.mozilla.org/es/docs/Web/CSS

## 🤝 Soporte

Si tienes problemas:
1. Revisa la sección de solución de problemas
2. Busca el error en Google
3. Revisa la documentación oficial
4. Pregunta en Stack Overflow

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**¡Buena suerte con tu sistema urodinámico! 🚀**
