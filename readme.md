 # Gestor de eventos 

Prueba tecnica de una aplicacion web para registrar eventos y poder visualizarlos.

## Tecnologias

- **Backend:** NestJS, Sequelize, PostgreSQL.
- **Frontend:** Next.js, React, TypeScript y shadcn/ui.


## Requisitos

- Node.js 20+.
- npm.
- PostgreSQL.

## Configuración de PostgreSQL

Crear una base de datos llamada `gdh_eventos` y configurarlo en .env.

En `backend/.env`, define:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=gdh_eventos
PORT=3000
```


## Instalación

Instala las dependencias de cada aplicación desde su carpeta:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Ejecución

Inicia el backend en una terminal:

```bash
cd backend
npm run start:dev
```

En otra terminal, inicia el frontend:

```bash
cd frontend
npm run dev
```

Para configurar la URL del backend en el frontend, define `NEXT_PUBLIC_API_URL` en .env:

```env
NEXT_PUBLIC_API_URL=URL_DE_TU_BACKEND
```

## Funcionalidades

- Listado de eventos en tarjetas.
- Busqueda por titulo.
- Creación de eventos mediante un formulario.

## API

### Listar eventos

```http
GET /eventos
```

Busqueda por titulo:

```http
GET /eventos?search=concierto
```

### Crear evento

```http
POST /eventos
Content-Type: application/json
```

Ejemplo de cuerpo:

```json
{
	"titulo": "Concierto de verano",
	"descripcion": "Evento musical al aire libre",
	"fecha": "2026-09-15",
	"ubicacion": "Auditorio central",
	"precio": 25.5,
	"publicado": true,
	"organizador_id": 1
}
```

## Notas

- El campo organizador_ID siempre se manda como un valor fijo desde el frontend.

