# Proyecto Web Publicitaria (Frontend + Backend)

Aplicación full‑stack compuesta por:

- Frontend: React + Vite (SPA), rutas protegidas y vistas públicas/privadas.
- Backend: API Flask (Python) para formulario de contacto, con SQLite y envío de correos vía Gmail SMTP.

Este README explica la estructura, instalación, variables de entorno, comandos de desarrollo, pruebas y despliegue.

## Estructura del proyecto

```
.
├─ public/
├─ src/
│  ├─ backend/                # API Flask: /contact, SQLite y SMTP
│  │  ├─ app.py               # App Flask + CORS + rate limit + endpoint
│  │  ├─ database.py          # Inicialización e inserción en SQLite
│  │  ├─ mailer.py            # Envío de emails por Gmail SMTP
│  │  ├─ requirements.txt     # Dependencias del backend
│  │  └─ .env.example         # Variables de entorno de ejemplo
│  ├─ components/             # Componentes UI (Header, Footer, ContactForm, ...)
│  ├─ pages/                  # Páginas (Home, Login, Admin/*, AboutUs, ...)
│  ├─ router/                 # Rutas (protegidas/públicas)
│  ├─ context/                # Contextos (Tema, Toasts, LandingSettings)
│  ├─ services/               # Servicios (auth, users, company, ...)
│  ├─ styles/                 # Estilos CSS Modules
│  └─ main.jsx                # Punto de entrada del frontend
├─ index.html
├─ package.json
├─ vite.config.js
└─ .env.local                 # Variables del frontend (no se sube al repo)
```

## Requisitos

- Node.js 18+ y npm
- Python 3.10+ y pip

## Variables de entorno

Frontend (archivo `.env.local` en la raíz del proyecto):

```
VITE_CONTACT_API_BASE=http://localhost:8000
```

En producción, apuntar a la URL del backend desplegado:

```
VITE_CONTACT_API_BASE=https://tu-backend.onrender.com
```

Backend (usar variables de entorno o un archivo `.env` local no versionado):

```
PORT=8000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=TU_CORREO_GMAIL
SMTP_PASS=TU_APP_PASSWORD_16
SMTP_FROM=TU_CORREO_GMAIL
CONTACT_TO_EMAIL=favio.vives.ruidias@gmail.com
CONTACT_RATE_PER_MIN=5
```

Para Gmail, es obligatorio usar “App Password” con 2FA activado.

## Instalación y scripts

Frontend:

```bash
npm install
npm run dev       # Inicio en desarrollo
npm run build     # Compilación de producción
npm run preview   # Previsualizar build
```

Backend (Windows PowerShell):

```powershell
pip install -r src/backend/requirements.txt
python -m src.backend.app   # Servidor en http://localhost:8000
```

## API de contacto

- Método: POST `POST /contact`
- Content-Type: `application/json`
- Body:

```json
{
  "nombre":  "string",
  "email":   "string",
  "mensaje": "string",
  "website": "string"  
}
```

Respuestas:

- Éxito: `{ "success": true }`
- Error validación: `{ "success": false, "error": "..." }`
- Límite de peticiones: HTTP 429 con `{ "success": false, "error": "..." }`

## Antispam y entregabilidad

- Honeypot (`website`) y rate limit por IP.
- Cabecera Reply‑To al email del remitente.
- Marca como “No es spam” en tus primeras pruebas si fuera necesario.

## Despliegue

Backend (Render u otro PaaS):

- Definir variables de entorno: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO_EMAIL`, `CONTACT_RATE_PER_MIN`, `PORT`.
- Comando de arranque (ejemplo): `python -m src.backend.app`.

Frontend:

- Compilar `npm run build` y servir estáticamente, o desplegar en Vercel/Netlify.
- Definir `VITE_CONTACT_API_BASE` apuntando al backend.

## Desarrollo local rápido

1. Backend: `python -m src.backend.app` (http://localhost:8000)
2. Frontend: `npm run dev` y comprobar que `VITE_CONTACT_API_BASE` apunta al backend local.

## Notas de seguridad

- Nunca subas tu App Password ni secretos al repositorio.
- Usa variables de entorno en tu hosting.
- Considera reCAPTCHA v3 si detectas más spam.

## Créditos

Autor: FAVIO

Contacto: favio.vives.ruidias@gmail.com
