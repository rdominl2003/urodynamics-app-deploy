# ⚡ Guía Rápida de Inicio

## 🎯 3 Pasos Esenciales

### 1️⃣ Configurar Supabase (5 minutos)

1. Ve a https://supabase.com → Sign up
2. Crear nuevo proyecto → Espera 2 minutos
3. Ve a **SQL Editor** → Pega el contenido de `database-schema.sql` → Run
4. Ve a **Storage** → Create bucket → Nombre: `patient-reports` → Public ✅
5. Ve a **Settings** → **API** → Copia:
   - Project URL
   - anon/public key

### 2️⃣ Configurar el Proyecto (2 minutos)

1. Crea archivo `.env` en la raíz del proyecto:
   ```
   VITE_SUPABASE_URL=tu_url_aqui
   VITE_SUPABASE_ANON_KEY=tu_key_aqui
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

### 3️⃣ Ejecutar (1 minuto)

```bash
npm run dev
```

¡Abre tu navegador en http://localhost:3000 y empieza a usar la app!

---

## 📦 ¿Qué necesito instalar?

Solo **Node.js**: https://nodejs.org (versión LTS)

---

## 🌐 ¿Cómo poner la app en internet?

### Método Más Rápido (Vercel):

1. Sube tu código a GitHub
2. Ve a https://vercel.com → Import project
3. Agrega las variables de entorno
4. Deploy

**Tiempo total: 10 minutos**
**Costo: $0 (gratis)**

Lee `DEPLOYMENT_GUIDE.md` para instrucciones detalladas.

---

## 🆘 Problemas Comunes

**Error al conectar con Supabase:**
→ Verifica que `.env` tenga las credenciales correctas

**npm install falla:**
→ Asegúrate de tener Node.js instalado

**La app no carga:**
→ Verifica que Supabase esté activo y el schema ejecutado

---

## 📚 Más Información

- **README completo**: Ver `README.md`
- **Guía de deployment**: Ver `DEPLOYMENT_GUIDE.md`
- **Schema de BD**: Ver `database-schema.sql`

---

**¡Listo para empezar! 🚀**
