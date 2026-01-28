# 🚀 Guía de Despliegue Paso a Paso

## Opción 1: Despliegue Local (Para Empezar)

### Requisitos
- Node.js instalado
- Cuenta de Supabase configurada

### Pasos
1. Abre una terminal en la carpeta del proyecto
2. Ejecuta: `npm install`
3. Crea archivo `.env` con tus credenciales de Supabase
4. Ejecuta: `npm run dev`
5. ¡Listo! La app estará en http://localhost:3000

---

## Opción 2: Despliegue en Vercel (Hosting Gratis)

### Paso 1: Preparar Git

```bash
# Inicializar Git
git init

# Agregar todos los archivos
git add .

# Crear commit
git commit -m "Initial commit - Urodynamics App"
```

### Paso 2: Subir a GitHub

1. Ve a https://github.com
2. Haz clic en "New repository"
3. Nombre: `urodynamics-app` (o el que prefieras)
4. **NO** marques "Initialize with README"
5. Haz clic en "Create repository"

6. En tu terminal, ejecuta:
```bash
git remote add origin https://github.com/TU_USUARIO/urodynamics-app.git
git branch -M main
git push -u origin main
```

### Paso 3: Desplegar en Vercel

1. Ve a https://vercel.com
2. Haz clic en "Sign Up" y regístrate con GitHub
3. Autoriza a Vercel acceder a tus repositorios
4. Haz clic en "New Project"
5. Busca y selecciona `urodynamics-app`
6. Haz clic en "Import"

### Paso 4: Configurar Variables de Entorno

**MUY IMPORTANTE**: Antes de hacer deploy, agrega las variables de entorno:

1. En la pantalla de configuración de Vercel, ve a "Environment Variables"
2. Agrega estas dos variables:

   **Variable 1:**
   - Name: `VITE_SUPABASE_URL`
   - Value: Tu URL de Supabase (https://xxx.supabase.co)

   **Variable 2:**
   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: Tu clave anon/public de Supabase

3. Haz clic en "Add" para cada variable

### Paso 5: Deploy

1. Haz clic en "Deploy"
2. Espera 2-3 minutos
3. ¡Listo! Tu app estará en línea

Tu URL será algo como: `urodynamics-app.vercel.app`

---

## Opción 3: Despliegue en Netlify

### Paso 1: Subir a GitHub
(Igual que Vercel - ver arriba)

### Paso 2: Conectar con Netlify

1. Ve a https://netlify.com
2. Sign up con GitHub
3. Haz clic en "Add new site" → "Import an existing project"
4. Conecta con GitHub y selecciona tu repositorio
5. Configura el build:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Paso 3: Variables de Entorno

1. Ve a "Site settings" → "Environment variables"
2. Agrega:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Paso 4: Deploy

1. Haz clic en "Deploy site"
2. Espera unos minutos
3. ¡Listo!

---

## Configurar Dominio Personalizado

### Si tienes un dominio (ej: misitioweb.com)

#### En Vercel:
1. Ve a tu proyecto → Settings → Domains
2. Haz clic en "Add"
3. Ingresa tu dominio
4. Sigue las instrucciones para configurar DNS en tu proveedor de dominios

#### En Netlify:
1. Ve a Site settings → Domain management
2. Haz clic en "Add custom domain"
3. Ingresa tu dominio
4. Configura los DNS según las instrucciones

### Comprar un dominio

**Recomendados:**
- **Namecheap**: https://namecheap.com (~$8-10/año)
- **Porkbun**: https://porkbun.com (~$3-8/año)
- **Google Domains**: https://domains.google (~$12/año)

**Pasos para comprar:**
1. Busca tu dominio deseado (ej: urodynamics-app.com)
2. Agrégalo al carrito
3. Completa el checkout
4. Conecta el dominio a Vercel/Netlify

---

## Actualizar la Aplicación

### Después del primer deploy

Cuando hagas cambios en tu código:

```bash
# 1. Guarda tus cambios
git add .
git commit -m "Descripción de los cambios"

# 2. Sube a GitHub
git push

# 3. ¡Eso es todo!
```

**Vercel/Netlify automáticamente:**
- Detectará los cambios
- Construirá la nueva versión
- Desplegará la actualización

⏱️ El proceso toma 2-3 minutos

---

## Verificar que Todo Funciona

### Checklist Post-Deploy

✅ La página se carga correctamente
✅ Puedo crear un nuevo paciente
✅ Puedo ver la lista de pacientes
✅ Puedo editar un paciente
✅ Puedo subir un reporte PDF
✅ Puedo ver los detalles de un paciente
✅ La búsqueda funciona

### Si algo no funciona:

1. **Verifica las variables de entorno**
   - En Vercel/Netlify, ve a Settings → Environment Variables
   - Confirma que estén correctamente configuradas

2. **Revisa los logs**
   - En Vercel: Ve a tu deploy → Functions
   - En Netlify: Ve a Deploys → [último deploy] → Deploy log

3. **Errores comunes:**
   - "Failed to fetch": Verifica credenciales de Supabase
   - "Network error": Verifica que Supabase esté activo
   - "404": Verifica que las rutas estén bien configuradas

---

## Backups y Seguridad

### Hacer Backup de la Base de Datos

1. Ve a Supabase → Database → Backups
2. Configura backups automáticos (gratis en plan gratuito)
3. O descarga backup manual cuando quieras

### Seguridad Básica

Para aplicación en producción:

1. **Activar autenticación**:
   ```sql
   -- En Supabase SQL Editor
   -- Modifica las políticas RLS para requerir auth
   ```

2. **Configurar RLS apropiadamente**:
   - Limita quién puede ver/editar datos
   - Agrega roles de usuario si es necesario

3. **HTTPS**:
   - Vercel/Netlify lo incluyen automáticamente ✅

---

## Costos

### Plan Gratuito (Suficiente para empezar)

**Supabase Free:**
- 500 MB de base de datos
- 1 GB de almacenamiento de archivos
- 50,000 usuarios activos/mes
- ✅ Suficiente para cientos de pacientes

**Vercel Free:**
- 100 GB de bandwidth/mes
- Despliegues ilimitados
- ✅ Suficiente para uso clínico pequeño/mediano

**Netlify Free:**
- 100 GB de bandwidth/mes
- 300 minutos de build/mes
- ✅ Similar a Vercel

### Si creces y necesitas más:

**Supabase Pro**: $25/mes
- 8 GB de base de datos
- 100 GB de almacenamiento
- 100,000 usuarios activos/mes

**Vercel Pro**: $20/mes
- 1 TB de bandwidth
- Mejor soporte

---

## Monitoreo

### Ver estadísticas de uso:

**En Supabase:**
- Dashboard → Database → Statistics
- Ve cuántos pacientes tienes
- Uso de almacenamiento

**En Vercel:**
- Analytics (gratis)
- Ve visitantes, tiempo de carga, etc.

---

## Siguiente Nivel

### Cuando tu aplicación crezca, considera:

1. **Autenticación de usuarios**
   - Login para médicos
   - Diferentes niveles de acceso

2. **Más funcionalidades**
   - Reportes y estadísticas
   - Gráficos de datos
   - Exportar a Excel/PDF

3. **App móvil**
   - React Native (mismo código, casi)
   - Disponible en iOS/Android

4. **Integración con otros sistemas**
   - API para conectar con otros software
   - Integración con dispositivos médicos

---

## 🆘 Soporte de Deployment

### Recursos útiles:

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Supabase Docs**: https://supabase.com/docs
- **Stack Overflow**: Busca tu error específico

### Si tienes problemas:

1. Revisa los logs de deployment
2. Verifica las variables de entorno
3. Prueba localmente primero (`npm run dev`)
4. Busca el error en Google
5. Pregunta en los foros oficiales

---

**¡Tu aplicación está lista para el mundo! 🌍**
