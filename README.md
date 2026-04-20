# Online Voting App Backend

Node.js + Express + MongoDB backend with JWT authentication and election voting APIs.

## Base URL

- Local: `http://localhost:5000`
- Docker: `http://localhost:5000`

## Quick Test Flow (Postman / Thunder Client)

Use this order:

1. Register user
2. Login user
3. Copy JWT token
4. Create election (protected)
5. List elections
6. Cast vote (protected)
7. Fetch results

For protected routes, add header:

- `Authorization: Bearer <YOUR_TOKEN>`
- `Content-Type: application/json`

---

## 1) Register

- Method: `POST`
- URL: `{{baseUrl}}/api/auth/register`
- Body (JSON):

```json
{
  "name": "Balaji",
  "email": "balaji@example.com",
  "password": "password123"
}
```

---

## 2) Login

- Method: `POST`
- URL: `{{baseUrl}}/api/auth/login`
- Body (JSON):

```json
{
  "email": "balaji@example.com",
  "password": "password123"
}
```

Save `token` from response and use it in `Authorization` header.

---

## 3) Get Profile (Protected)

- Method: `GET`
- URL: `{{baseUrl}}/api/auth/profile`

---

## 4) Create Election (Protected)

- Method: `POST`
- URL: `{{baseUrl}}/api/elections`
- Body (JSON):

```json
{
  "title": "Student Council 2026",
  "description": "Annual student election",
  "startDate": "2026-04-10T00:00:00.000Z",
  "endDate": "2027-04-20T23:59:59.000Z",
  "candidates": [
    { "name": "Alice", "party": "Unity" },
    { "name": "Bob", "party": "Progress" }
  ]
}
```

Copy:

- `election._id` as `electionId`
- one candidate `_id` as `candidateId`

---

## 5) List Elections

- Method: `GET`
- URL: `{{baseUrl}}/api/elections`

---

## 6) Get One Election

- Method: `GET`
- URL: `{{baseUrl}}/api/elections/{{electionId}}`

---

## 7) Cast Vote (Protected)

- Method: `POST`
- URL: `{{baseUrl}}/api/elections/{{electionId}}/vote`
- Body (JSON):

```json
{
  "candidateId": "{{candidateId}}"
}
```

If you try again with the same user and election, API returns conflict because one user can vote only once per election.

---

## 8) Get Election Results

- Method: `GET`
- URL: `{{baseUrl}}/api/elections/{{electionId}}/results`

---

## Optional: Thunder Client Variables

Create environment variables:

- `baseUrl` = `http://localhost:5000`
- `token` = `<JWT from login>`
- `electionId` = `<Election ID>`
- `candidateId` = `<Candidate ID>`

Then use:

- Header: `Authorization: Bearer {{token}}`

---

## Run Instructions

### Local

1. Copy `.env.example` to `.env`
2. Start MongoDB locally
3. Run:
   - `npm install`
   - `npm run dev`

### Docker

1. `.env.docker` is already included for compose
2. Run:
   - `docker compose up --build`

### If Docker Pull Fails (Timeout/Docker Hub)

- Ensure Docker daemon is running
- Retry pull manually: `docker pull mongo:7`
- If DNS/network issue persists, set Docker DNS to `8.8.8.8` and `1.1.1.1` in Docker daemon settings, then restart Docker
# Online-Voting-System
