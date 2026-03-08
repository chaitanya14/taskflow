# TaskFlow

A full-stack task management app with real-time updates, team collaboration, and a Kanban board interface.

## Tech Stack

| Layer      | Stack                                          |
|------------|-------------------------------------------------|
| Backend    | Node.js, Express, PostgreSQL, Objection.js/Knex |
| Frontend   | React 18, Vite, TypeScript, Tailwind CSS        |
| Real-time  | WebSocket (`ws`)                                |
| Infra      | Docker, GitHub Actions, Nginx                   |

## Project Structure

```
taskflow/
├── src/
│   ├── server/              # Express API
│   │   ├── routes/          # auth, tasks, boards
│   │   ├── models/          # User, Task, Board (Objection.js)
│   │   ├── middleware/      # auth, validation, error handling
│   │   ├── services/        # business logic
│   │   ├── config.js        # environment config
│   │   ├── db.js            # database connection
│   │   └── index.js         # server entry point
│   ├── client/              # React frontend (Vite)
│   │   └── src/
│   │       ├── pages/       # Login, Board, Settings
│   │       ├── components/  # TaskCard, KanbanColumn, Layout, etc.
│   │       ├── hooks/       # useTasks, useBoards
│   │       ├── api/         # API client (axios)
│   │       └── context/     # AuthContext
│   └── shared/              # shared types, constants, validators
├── migrations/              # Knex database migrations
├── knexfile.js              # Knex configuration
└── package.json             # root package (server)
```

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **PostgreSQL** running locally (or via Docker)

### 1. Clone & Install

```bash
git clone https://github.com/chaitanya14/taskflow.git
cd taskflow

# Install server dependencies
npm install

# Install client dependencies
cd src/client && npm install && cd ../..
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your database credentials and a secure JWT secret:

| Variable             | Default                                            | Description              |
|----------------------|----------------------------------------------------|--------------------------|
| `PORT`               | `3000`                                             | API server port          |
| `DATABASE_URL`       | `postgresql://taskflow:taskflow@localhost:5432/taskflow` | PostgreSQL connection    |
| `JWT_SECRET`         | —                                                  | **Change this!**         |
| `JWT_ACCESS_EXPIRES` | `15m`                                              | Access token TTL         |
| `JWT_REFRESH_EXPIRES`| `7d`                                               | Refresh token TTL        |
| `CORS_ORIGIN`        | `http://localhost:5173`                             | Frontend dev server URL  |

### 3. Set Up the Database

```bash
# Create the database
createdb taskflow

# Run migrations
npm run migrate
```

### 4. Start Development

```bash
# Terminal 1 — API server (auto-reloads)
npm run dev

# Terminal 2 — React frontend
cd src/client && npm run dev
```

- **API:** http://localhost:3000
- **Frontend:** http://localhost:5173 (proxies `/api` to the backend)

## API Endpoints

All responses use the envelope format: `{ data, error, meta }`

### Auth

| Method | Endpoint             | Description         |
|--------|----------------------|---------------------|
| POST   | `/api/auth/register` | Create new account  |
| POST   | `/api/auth/login`    | Login, get JWT      |
| GET    | `/api/auth/me`       | Current user info   |

### Tasks

| Method | Endpoint           | Description                      |
|--------|--------------------|----------------------------------|
| GET    | `/api/tasks`       | List tasks (filter by status/assignee) |
| POST   | `/api/tasks`       | Create a task                    |
| PATCH  | `/api/tasks/:id`   | Update task                      |
| DELETE | `/api/tasks/:id`   | Delete task                      |

### Boards

| Method | Endpoint         | Description    |
|--------|------------------|----------------|
| GET    | `/api/boards`    | List boards    |
| POST   | `/api/boards`    | Create board   |

### WebSocket

| Endpoint     | Description                  |
|--------------|------------------------------|
| `WS /api/ws` | Real-time task update events |

## Available Scripts

### Server (root)

| Script              | Description                     |
|---------------------|---------------------------------|
| `npm run dev`       | Start server with `--watch`     |
| `npm start`         | Start server (production)       |
| `npm run migrate`   | Run database migrations         |
| `npm run migrate:rollback` | Roll back last migration |
| `npm test`          | Run server tests                |

### Client (`src/client/`)

| Script              | Description                     |
|---------------------|---------------------------------|
| `npm run dev`       | Vite dev server                 |
| `npm run build`     | Production build                |
| `npm run preview`   | Preview production build        |
| `npm run lint`      | ESLint check                    |
| `npm run typecheck` | TypeScript type check           |

## Branch Conventions

| Pattern            | Usage                          |
|--------------------|--------------------------------|
| `main`             | Production-ready code          |
| `alice/<feature>`  | Backend feature branches       |
| `bob/<feature>`    | Frontend feature branches      |
| `carol/<feature>`  | DevOps/infra branches          |

## Roadmap

- [x] Project scaffold (backend + frontend)
- [x] Database schema & migrations
- [ ] Auth system (JWT + refresh tokens)
- [ ] Board & task CRUD
- [ ] Kanban board UI with drag-and-drop
- [ ] Real-time updates via WebSocket
- [ ] Docker Compose for local dev
- [ ] CI/CD pipeline
- [ ] Production deployment

## License

Private — internal use only.
