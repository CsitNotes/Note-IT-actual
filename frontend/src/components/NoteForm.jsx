import { createNote } from '../api/notes'
import { COURSE_LIST, COURSES } from '../data/courses'
import { validateNote } from '../lib/validation'
import { FileField, Notice, SelectField, TextField } from './forms/Fields'
import { useForm } from './forms/useForm'

// PROVISIONAL: course, semester, subject and resource type come from the existing
// course data and the draft site's tabs. The backend must confirm how a note is
// identified (see the handoff list in the README).
const RESOURCE_TYPES = ['Notes', 'Syllabus', 'Past questions']

const INITIAL = {
  course: '',
  semester: '',
  subjectCode: '',
  resourceType: '',
  title: '',
  file: null,
}

const MESSAGES = {
  notReady:
    'Adding notes is not available yet. The notes service is not connected to this site, so nothing was saved.',
  rejected: 'You do not have permission to add notes.',
}

export default function NoteForm() {
  const form = useForm({
    initial: INITIAL,
    validate: validateNote,
    messages: MESSAGES,
    submit: (values) => createNote(values),
  })
  const busy = form.status === 'submitting'
  const { values } = form

  const course = values.course ? COURSES[values.course] : null
  const semesterOptions = course
    ? course.semesters.map((_, i) => ({ value: String(i + 1), label: `Semester ${i + 1}` }))
    : []
  const subjectOptions =
    course && values.semester
      ? course.semesters[Number(values.semester) - 1].map(([code, name]) => ({
          value: code,
          label: `${code} ${name}`,
        }))
      : []

  if (form.status === 'success') {
    return (
      <div className="auth__done">
        <Notice tone="success" title="Note saved">
          “{values.title}” was added to {course.short}, semester {values.semester}.
        </Notice>
        <button type="button" className="btn btn--primary" onClick={form.reset}>
          Add another note
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
      {form.formError && <Notice tone="error">{form.formError}</Notice>}

      <SelectField
        label="Course"
        name="course"
        placeholder="Choose a course"
        options={COURSE_LIST.map((c) => ({ value: c.slug, label: c.short }))}
        value={values.course}
        onChange={(e) => {
          // Changing course invalidates the semester and subject picks.
          form.setValues((v) => ({ ...v, course: e.target.value, semester: '', subjectCode: '' }))
        }}
        error={form.errors.course}
        disabled={busy}
      />
      <SelectField
        label="Semester"
        name="semester"
        placeholder={course ? 'Choose a semester' : 'Choose a course first'}
        options={semesterOptions}
        value={values.semester}
        onChange={(e) =>
          form.setValues((v) => ({ ...v, semester: e.target.value, subjectCode: '' }))
        }
        error={form.errors.semester}
        disabled={busy || !course}
      />
      <SelectField
        label="Subject"
        name="subjectCode"
        placeholder={values.semester ? 'Choose a subject' : 'Choose a semester first'}
        options={subjectOptions}
        value={values.subjectCode}
        onChange={(e) => form.set('subjectCode', e.target.value)}
        error={form.errors.subjectCode}
        disabled={busy || !values.semester}
      />
      <SelectField
        label="Resource type"
        name="resourceType"
        placeholder="Choose a resource type"
        options={RESOURCE_TYPES.map((t) => ({ value: t, label: t }))}
        value={values.resourceType}
        onChange={(e) => form.set('resourceType', e.target.value)}
        error={form.errors.resourceType}
        disabled={busy}
      />
      <TextField
        label="Title"
        name="title"
        value={values.title}
        onChange={(e) => form.set('title', e.target.value)}
        error={form.errors.title}
        disabled={busy}
      />
      <FileField
        label="File"
        name="file"
        hint="PDF only."
        accept="application/pdf,.pdf"
        onChange={(e) => form.set('file', e.target.files[0] ?? null)}
        error={form.errors.file}
        disabled={busy}
      />

      <button type="submit" className="btn btn--primary" disabled={busy}>
        {busy && <span className="btn__spinner" aria-hidden="true" />}
        {busy ? 'Saving note…' : 'Add note'}
      </button>
    </form>
  )
}
