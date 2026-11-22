BCSIT (course) -> semesters (1 to 8) -> subjects -> resources
users -> feedback

## courses
Fields:
- id (automatic)
- name (text, unique, e.g. BCSIT)
- description (text, optional)

- id: 1, name: BCSIT, description: Bachelor Of Computer System and Information Technology

## semesters
Fields:
- id (automatic)
- course -> courses (which program this semester belongs to)
- number (1 to 8, unique within a course)

Example rows:
- id: 1, course: 1 (BCSIT), number: 1
- id: 2, course: 1 (BCSIT), number: 2

## subjects
Fields:
- id (automatic)
- semester -> semesters (each subject belongs to one semester)
- code (text, unique, e.g. MTH105)
- name (text, e.g. Mathematics-I)
- description (text, optional)

Example rows:
- id: 1, semester: 1 (BCSIT, Semester 1), code: ENG101, name: English, description: Foundation of descriptive English

## resources
Fields:
- id (automatic)
- subject -> subjects (which subject this resource belongs to)
- title (text example: English Unit 1 Notes)
- type (notes, syllabus, question)
- url (link to the file)
- created_at (set automatically when added)

Example rows:
- id: 1, subject: 1 (ENG101, English), title: Unit 1 Notes, type: notes, url: link to notes
- id: 2, subject: 1 (ENG101, English), title: Unit 1 Syllabus, type: syllabus, url: link to syllabus

## users
Fields:
- id (automatic)
- email (text, unique)
- password (stored hashed, never plain text)
- date_joined (set automatically)
- is_staff (true for admins who can use the admin panel, false for students)

## feedback
Fields:
- id (automatic)
- user -> users (who sent it)
- message (text)
- rating (number 1 to 5, optional for now)
- created_at (set automatically)

## Open questions
- Login with email or username?
- Resources: links only, or uploaded files too?
- Feedback rating: required or optional?