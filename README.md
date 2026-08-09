# Casa Gaviota — Chatbot

Chatbot de respuestas automatizadas para Casa Gaviota.
Backend Node.js + simulador de chat con panel de sesión y logs por canal.

## Estructura

```
src/
├── index.js                 # Servidor Express (API)
├── flows/
│   ├── menu.js              # Router principal + menú
│   ├── psicologica.js       # Flujo atención psicológica
│   ├── legal.js             # Flujo asesoría legal
│   └── otrosFlujos.js       # Bio, StandUP, EmpEco, Servicios, Empresarial, Donativos, RRHH
├── db/
│   └── sessions.js          # Manejador de sesiones en memoria
└── config/
    └── messages.js          # TODOS los textos del bot (editar aquí)

simulator.html               # Simulador visual de chat
```

## Cómo correr

```bash
# Instalar dependencias
npm install

# Correr en desarrollo (con auto-reload)
npm run dev

# O en producción
npm start
```

El servidor queda en: **http://localhost:3000**

## Probar el simulador

1. Abre `simulator.html` en tu navegador (doble clic o arrastrarlo a Chrome/Firefox)
2. El simulador se conecta automáticamente al backend en localhost:3000
3. Escribe "hola" para iniciar

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/message | Envía mensaje, recibe respuesta + sesión + logs |
| GET | /api/session/:userId | Estado actual de sesión |
| DELETE | /api/session/:userId | Reinicia sesión |
| GET | /api/new-user | Genera userId aleatorio |

## Editar textos

Todos los mensajes del bot están en `src/config/messages.js`.
No es necesario tocar lógica para cambiar textos.

## Despliegue en Vercel

El proyecto necesita adaptarse a Serverless Functions para Vercel.
Se recomienda Railway para desarrollo inicial (soporta Express directamente).

En Railway:
1. Conectar repo de GitHub
2. Variable de entorno: PORT (Railway la asigna automáticamente)
3. Start command: `npm start`
