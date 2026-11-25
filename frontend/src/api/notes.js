import { request } from './client'

// Admin adds a note. PROVISIONAL multipart field names; confirm with the backend
// team. The backend decides who may do this, the UI only hides the form.
export function createNote({ course, semester, subjectCode, resourceType, title, file }) {
  const form = new FormData()
  form.append('course', course)
  form.append('semester', String(semester))
  form.append('subject_code', subjectCode)
  form.append('resource_type', resourceType)
  form.append('title', title)
  form.append('file', file)
  return request('createNote', { form })
}
