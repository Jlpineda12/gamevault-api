# GameVault

API REST y panel web para gestionar tu biblioteca personal de videojuegos: añadir títulos, filtrar, puntuar y ver estadísticas.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-SQLite-2D3748?logo=prisma&logoColor=white)

## Características

- Interfaz web en `http://localhost:3000`
- CRUD de juegos con filtros por título, género y plataforma
- Estados: `PLAYING`, `COMPLETED`, `PENDING`, `ABANDONED`
- Endpoint de estadísticas (`/games/stats`)
- Base de datos SQLite con Prisma

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm 9+

## Instalación rápida

```bash
git clone https://github.com/TU_USUARIO/gamevault-api.git
cd gamevault-api

cp .env.example .env

npm install
npx prisma migrate deploy
npm run db:seed

npm run dev
```

Abre **http://localhost:3000** en el navegador.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor con recarga automática (nodemon) |
| `npm start` | Servidor en producción local |
| `npm run db:migrate` | Aplica migraciones de Prisma |
| `npm run db:seed` | Inserta juegos de ejemplo (solo si la BD está vacía) |
| `npm run db:reset` | Reinicia la BD y vuelve a aplicar migraciones + seed |

## Variables de entorno

Copia `.env.example` a `.env`:

```env
DATABASE_URL="file:./prisma/dev.db"
PORT=3000
```

`PORT` es opcional; por defecto usa `3000`.

## API REST

Base URL: `http://localhost:3000`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/games` | Lista juegos (`?title=&genre=&platform=`) |
| `GET` | `/games/:id` | Un juego por ID |
| `POST` | `/games` | Crear juego (JSON) |
| `PATCH` | `/games/:id` | Actualizar juego |
| `DELETE` | `/games/:id` | Eliminar juego |
| `GET` | `/games/stats` | Estadísticas generales |

### Ejemplo: crear un juego

```bash
curl -X POST http://localhost:3000/games \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Hollow Knight",
    "genre": "Metroidvania",
    "platform": "PC",
    "status": "COMPLETED",
    "score": 9.5,
    "review": "Exploración y combate excepcionales."
  }'
```

### Cuerpo mínimo para crear

```json
{
  "title": "Nombre del juego"
}
```

Campos opcionales: `genre`, `platform`, `status`, `score`, `review`, `releaseYear`.

## Estructura del proyecto

```
gamevault-api/
├── public/
│   └── index.html      # Frontend
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.js
├── src/
│   ├── app.js
│   ├── routes/
│   └── controllers/
├── .env.example
└── package.json
```

## Publicar en GitHub (primera vez)

Desde la raíz del proyecto, con Git ya inicializado:

1. Crea un repositorio vacío en GitHub llamado `gamevault-api` (sin README ni `.gitignore`).
2. Conecta y sube:

```bash
git remote add origin https://github.com/TU_USUARIO/gamevault-api.git
git branch -M main
git push -u origin main
```

Sustituye `TU_USUARIO` por tu usuario de GitHub.

## Licencia

ISC
