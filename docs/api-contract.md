# Note-IT API contract

This is the agreement between frontend, backend and database about what the API sends and receives. Field names come from `docs/database-schema.md`. If a name changes there, change it here too.

## General rules

- Base URL (local): `http://localhost:8000/api/`
- All requests and responses use JSON.
- Visitors can view all pages and lists without logging in. Only feedback needs login.
- Logged-in requests send the token in a header: `Authorization: Token <token>`
- Lists are returned as plain arrays.

### Error format

Field errors (400), for example a bad signup:
```json
{ "email": ["Enter a valid email address."] }
```

Other errors (401, 403, 404):
```json
{ "detail": "Not found." }
```

| Status | Meaning |
|---|---|
| 400 | Bad data sent (details per field) |
| 401 | Not logged in, or token invalid (only on endpoints that need login) |
| 404 | The course, semester or subject does not exist |

---

## Auth

### POST /api/auth/signup/
Login required: no

Request:
```json
{ "username": "student1", "email": "student@example.com", "password": "secret123" }
```
Response 201:
```json
{ "token": "abc123...", "user": { "id": 1, "username": "student1", "email": "student@example.com" } }
```
Errors: 400 if the username or email is already used, the email is invalid, or the password is too short.

### POST /api/auth/login/
Login required: no

Users can log in with either their username or their email. Send it in the `login` field.

Request:
```json
{ "login": "student1", "password": "secret123" }
```
or
```json
{ "login": "student@example.com", "password": "secret123" }
```
Response 200:
```json
{ "token": "abc123...", "user": { "id": 1, "username": "student1", "email": "student@example.com" } }
```
Errors: 400 if the username/email or password is wrong.

### GET /api/auth/me/
Login required: yes

Response 200:
```json
{ "id": 1, "username": "student1", "email": "student@example.com" }
```
Errors: 401 if the token is missing or invalid.

### POST /api/auth/logout/
Login required: yes

Response 204 (no body). The token stops working.

---

## Courses, semesters and subjects

### GET /api/courses/
Login required: no

Response 200:
```json
[
  { "id": 1, "name": "BCSIT", "description": "Bachelor of Computer System and Information Technology" }
]
```

### GET /api/courses/{course_id}/semesters/
Login required: no

Response 200:
```json
[
  { "id": 1, "number": 1 },
  { "id": 2, "number": 2 }
]
```
Errors: 404 if the course does not exist.

### GET /api/semesters/{semester_id}/subjects/
Login required: no

Response 200:
```json
[
  { "id": 1, "code": "ENG101", "name": "English", "description": "Foundation of descriptive English" }
]
```
Errors: 404 if the semester does not exist.

---

## Resources

### GET /api/subjects/{subject_id}/resources/
Login required: no (for now, see "Later" below)

Optional filter: `?type=notes` (one of `notes`, `syllabus`, `question`). Without it, all types are returned.

Response 200:
```json
[
  {
    "id": 1,
    "title": "Unit 1 Notes",
    "type": "notes",
    "url": "https://drive.google.com/...",
    "created_at": "2026-11-22T10:30:00Z"
  }
]
```
An empty list `[]` means the subject has no resources of that type yet.

Errors: 400 if `type` is not one of the three values, 404 if the subject does not exist.

---

## Feedback

### POST /api/feedback/
Login required: yes

Request:
```json
{ "message": "Great site!", "rating": 5 }
```
`rating` is optional (1 to 5).

Response 201:
```json
{ "id": 1, "message": "Great site!", "rating": 5, "created_at": "2026-11-22T10:30:00Z" }
```
Errors: 400 if the message is empty or the rating is outside 1 to 5, 401 if not logged in.

---

## Decisions

- Login: users can log in with either username or email.
- Feedback rating is optional (1 to 5).
- Visitors can view all pages for now. Only sending feedback needs login.
- User types for now: student and admin only.

## Later (not in the first version)

- A premium model: past-question solutions would be hidden from visitors and non-premium users. When it is built, resources will need a flag for premium content, and the resources endpoint will check login or subscription for those items.

## Open questions

- Resources: links only, or uploaded files too? (The examples above assume links, using the `url` field. If files are added, a `file` field is added to resources.)