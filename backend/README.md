# Returns Desk Backend

This is the same backend the class used for the gig tracker assignments, with library returns as its data. It stores each return as a gig-style record (`category`, `value`, `rating`, ...). The app's `api/returns.js` translates those names, so you don't need to change anything here.

## Purpose

This project is a local Node.js and Express backend for teaching:

- read-only fetches for Assignment 2
- authentication and protected API access for Assignment 3
- persistent gig-record creation for later assignments

It is intentionally simple:

- local development only
- JSON file persistence
- JWT access tokens only
- no email verification or forgot-password flow
- no database server

## Tech Stack

- Node.js
- Express
- JavaScript
- bcryptjs (a plain JavaScript bcrypt, so `npm install` doesn't need to compile anything)
- jsonwebtoken
- dotenv
- cors
- nodemon

## Project Structure

```text
backend/
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── server.js
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── env.js
    ├── controllers/
    │   ├── authController.js
    │   ├── recordController.js
    │   └── sampleController.js
    ├── data/
    │   ├── seed.json
    │   └── db.json      (created from seed.json the first time the server starts)
    ├── middleware/
    │   ├── auth.js
    │   ├── testControls.js
    │   ├── errorHandler.js
    │   └── notFound.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── recordRoutes.js
    │   └── sampleRoutes.js
    └── utils/
        ├── db.js
        ├── jwt.js
        ├── resetData.js
        └── validators.js
```

## Setup

1. Open a terminal in this folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Optional: create `.env` from `.env.example`. Without it, the server uses port 4000 and a development-only secret, which is all Assignment 2 needs.

**No need to do this step for Assignment 2!**

   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

For a plain Node run:

```bash
npm start
```

The terminal prints a line for each request the server answers, such as `GET /entries 200`.

## Environment Variables

Use a `.env` file with:

- `PORT`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`

Example:

```env
PORT=4000
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1h
```

## Seed Data

The starting data lives in `src/data/seed.json`. The first time the server starts, it copies that file to `src/data/db.json`, and from then on it reads and saves `db.json`. Git ignores `db.json`, so the gigs you create stay on your computer.

To put the data back the way it started, stop the server and run:

```bash
npm run reset-data
```

Seeded accounts, both with the password `Password123!`:

- `librarian@example.com`, who has 14 returned books
- `branch2@example.com`, who has none

The public sample dataset (`/sample-entries`) is empty. The Returns Desk app doesn't use it.

## How the Backend Fits the Course

The backend intentionally exposes two different collection routes:

- `GET /sample-entries` for read-only work that does not require authentication
- `/entries` for authenticated user-owned data

This split is deliberate and matches the course progression.

### Assignment 2

Students can fetch sample records from a public read-only endpoint:

- `GET /sample-entries`
- `GET /sample-entries/:id`

These routes do not require auth and are intended for read-only fetching and derived metric work before authentication is introduced.

`GET /sample-entries` returns `{ "records": [...] }` with 16 records. `notes` and `details` are missing from some records, so apps have to handle both.

Two test controls let you see your app's loading and error states. They only work on `GET /sample-entries`:

| URL | Response |
| --- | --- |
| `/sample-entries?delay=2000` | Waits 2 seconds before responding (up to 10000) |
| `/sample-entries?error=1` | Responds with status 500 and `{ "error": "The server failed on purpose (error=1)." }` |
| `/sample-entries?delay=2000&error=1` | Waits, then fails |

### Assignment 3 and beyond

Students authenticate and then use protected gig-record routes. `GET /entries` and `POST /entries` accept the same `delay` and `error` test controls as `/sample-entries`, after the token check:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /entries`
- `GET /entries/:id`
- `POST /entries`
- `PUT /entries/:id`
- `DELETE /entries/:id`

Protected routes require:

```http
Authorization: Bearer <token>
```

Use `/entries` for any assignment task that requires authenticated user-specific data or record creation.

## Gig Record Shape

```json
{
  "id": 1,
  "userId": "user_seed_001",
  "date": "2026-02-10",
  "title": "Downtown lunch delivery",
  "category": "Food Delivery",
  "value": 24.5,
  "rating": 4,
  "notes": "Busy lunch rush and quick handoff",
  "details": {
    "platform": "SwiftDrop",
    "location": "Downtown",
    "durationMinutes": 55
  }
}
```

Validation rules:

- `date` is required and must be `YYYY-MM-DD`
- `title` is required
- `category` is required
- `value` is required and must be a non-negative number
- `rating` is required and must be an integer from 1 to 5
- `notes` is optional string
- `details` is optional object

## API Summary

### Health

- `GET /`

### Public sample data

- `GET /sample-entries`
- `GET /sample-entries/:id`

### Public auth

- `POST /auth/register`
- `POST /auth/login`

### Protected auth

- `GET /auth/me`

### Protected gig records

- `GET /entries`
- `GET /entries/:id`
- `POST /entries`
- `PUT /entries/:id`
- `DELETE /entries/:id`

## Example Requests

Register:

```bash
curl -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"New Branch","email":"newbranch@example.com","password":"Password123!"}'
```

Login:

```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"librarian@example.com","password":"Password123!"}'
```

Create record after login:

```bash
curl -X POST http://localhost:4000/entries \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"date":"2026-02-13","title":"Afternoon parcel run","category":"Food Delivery","value":22,"rating":4,"notes":"Good parking near pickup","details":{"platform":"SwiftDrop","durationMinutes":44}}'
```

## Networking Notes for React Native

When connecting from Expo or React Native:

- Android emulator usually needs `http://10.0.2.2:<port>`
- iOS simulator can usually use `http://localhost:<port>`
- physical devices should use your computer's LAN IP

If the Android app blocks HTTP during development, allow cleartext traffic in the Android manifest for local testing.

## Disclaimer

This backend is for instructional use in a local classroom or lab context. It is not production-ready.
