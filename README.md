# Student Hub Backend

Node.js + Express + MongoDB backend for the Student Productivity Hub.

## Frontend

The React frontend lives in the `frontend/` folder and talks to this API.

Run it separately:

```bash
cd frontend
npm install
npm run dev
```

If your backend is not on `http://localhost:5000`, create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000
```

## Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT authentication
- bcrypt
- dotenv
- cors

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

3. Run the server:

```bash
npm run dev
```

## API routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/assignments`
- `POST /api/assignments`
- `PUT /api/assignments/:id`
- `DELETE /api/assignments/:id`
- `GET /api/notes`
- `POST /api/notes`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`
- `GET /api/timetable`
- `POST /api/timetable`
- `PUT /api/timetable/:id`
- `DELETE /api/timetable/:id`
- `GET /api/gpa`
- `GET /api/gpa/summary`
- `POST /api/gpa`
- `PUT /api/gpa/:id`
- `DELETE /api/gpa/:id`

## List filters

The list endpoints support pagination and search:

- `GET /api/tasks?page=1&limit=20&search=exam`
- `GET /api/assignments?page=1&limit=20&search=math`
- `GET /api/notes?page=1&limit=20&search=lecture`
- `GET /api/timetable?page=1&limit=20&search=monday`
- `GET /api/gpa?page=1&limit=20&search=A`

Optional filters also exist for some resources, such as `status`, `priority`, and `day`.

## Smoke test

Run the included smoke test after starting the server:

```bash
npm run smoke
```

## Notes

- All module routes are protected with JWT middleware.
- Records are scoped to the logged-in user, with admin access allowed for full visibility.
- Replace the placeholder MongoDB URI with your Atlas connection string before running the app.
