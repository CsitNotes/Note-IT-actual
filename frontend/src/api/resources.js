import { request } from './client'
import { ApiError, NotFoundError } from './errors'

export const RESOURCE_TYPES = [
  { value: 'notes', label: 'Notes' },
  { value: 'syllabus', label: 'Syllabus' },
  { value: 'question', label: 'Past Questions' },
]

// GET /api/subjects/{subject_id}/resources/?type=...
// The backend filter values are notes, syllabus and question.
export async function getResources(subjectId, type) {
  try {
    const data = await request('subjectResources', {
      params: { subject_id: subjectId },
      query: type ? { type } : undefined,
    })
    return Array.isArray(data) ? data : []
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      throw new NotFoundError(`subject ${subjectId}`)
    }
    throw error
  }
}
