# Personal Portfolio Management System (Express.js)

**Name:** Anas Boranbayev  
**Group:** SE-2511

## Objective
Build a backend REST API using Node.js and Express.js for managing personal portfolio profiles, applying MVC architecture, modular routing, custom middleware, centralized error handling, and endpoint testing in Postman.

## Project Structure
```text
.
├── app.js                          # Express app setup, middleware, routes, 404 & error handlers
├── models/
│   └── profileModel.js             # Profile entity & ProfileManager singleton (in-memory array)
├── controllers/
│   └── profileController.js        # Request handling, ID parsing, error forwarding, JSON responses
├── routes/
│   └── profileRoutes.js            # Modular Express router mounted at /api/profiles
├── middleware/
│   ├── logger.js                   # Request logger (timestamp, HTTP method, URL)
│   └── validateProfile.js          # Request body validator for POST and PUT
├── package.json
└── README.md
```

## Setup & Running Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/SailinEast/mvc-architecture-backend
   cd mvc-architecture-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on port `3000`):
   ```bash
   npm start
   ```
   *(Or `npm run dev` to run with `node --watch app.js`.)*

## Implementation Steps
1. **Project Setup:** Initialized the Node.js project (`npm init -y`), installed Express (`npm install express`), enabled ES Modules (`"type": "module"`), and added `.gitignore` for `node_modules/`.
2. **Model Layer (`models/profileModel.js`):** Implemented an immutable `Profile` class and a singleton `ProfileManager` class with private `#profiles` storage and `#nextId` counter providing pure CRUD methods.
3. **Middleware (`middleware/`):** Created a request logging middleware (`logger.js`) and a profile payload validation middleware (`validateProfile.js`) verifying `name`, `email`, `title`, `biography`, and optional `skills`.
4. **Controller Layer (`controllers/profileController.js`):** Implemented 5 CRUD controller handlers with strict `:id` validation (`parseId`), a reusable error-forwarding wrapper (`ok`), and appropriate HTTP status codes (`200`, `201`, `400`, `404`).
5. **Modular Routing & Error Handling (`routes/profileRoutes.js`, `app.js`):** Connected CRUD routes with `express.Router()`, attached `validate` to `POST`/`PUT`, mounted routes at `/api/profiles`, and added `404` catch-all plus 4-parameter centralized error-handling middleware (`400` for malformed JSON, `500` for unexpected errors).
6. **Postman Verification:** Tested all valid CRUD flows and invalid/error edge cases in Postman.

## API Documentation

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles | `200` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200`, `400`, `404` |
| `POST` | `/api/profiles` | Create a new profile | `201`, `400` |
| `PUT` | `/api/profiles/:id` | Update an existing profile | `200`, `400`, `404` |
| `DELETE` | `/api/profiles/:id` | Delete a profile | `200`, `400`, `404` |

**Example Request Body (`POST` / `PUT`):**
```json
{
  "name": "Alice Smith",
  "email": "alice@domain.com",
  "title": "Backend Developer",
  "biography": "Node.js and Express developer.",
  "skills": ["Node.js", "Express"] // (optional)
}
```

## Postman Testing Screenshots

### Step 1: GET /api/profiles — Retrieve All Profiles (200 OK)
![GET All Profiles](screenshots/01-get-all.png)

### Step 2: GET /api/profiles/1 — Retrieve Single Profile (200 OK)
![GET Single Profile](screenshots/02-get-one.png)

### Step 3: POST /api/profiles — Create New Profile (201 Created)
![POST Create Profile](screenshots/03-post-create.png)

### Step 4: PUT /api/profiles/3 — Update Existing Profile (200 OK)
![PUT Update Profile](screenshots/04-put-update.png)

### Step 5: DELETE /api/profiles/3 — Delete Profile (200 OK)
![DELETE Profile](screenshots/05-delete.png)

### Step 6: POST /api/profiles — Invalid / Missing Fields (400 Bad Request)
![POST Validation Error](screenshots/06-post-invalid.png)

### Step 7: POST /api/profiles — Malformed JSON Body (400 Bad Request)
![Malformed JSON Error](screenshots/07-malformed-json.png)

### Step 8: GET /api/profiles/abc — Invalid Profile ID (400 Bad Request)
![Invalid ID Error](screenshots/08-invalid-id.png)

### Step 9: GET /api/profiles/999 — Nonexistent Profile (404 Not Found)
![Profile Not Found](screenshots/09-not-found.png)

### Step 10: GET /api/unknown — Unknown Route (404 Not Found)
![Unknown Route 404](screenshots/10-unknown-route.png)

## Summary & Reflection
Building this backend reinforced how clean separation of concerns in MVC makes Express applications easier to scale, debug, and test. Isolating data logic in `ProfileManager`, HTTP logic in controllers, validation in dedicated middleware, and global error handling in `app.js` kept every file focused on a single responsibility. Testing both valid and invalid requests in Postman confirmed proper status codes (`200`, `201`, `400`, `404`, `500`) and consistent JSON responses across the entire API.