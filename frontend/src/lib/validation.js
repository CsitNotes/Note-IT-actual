// Client-side checks are for quick feedback only. The backend stays the source of truth.

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

export const PASSWORD_MIN_LENGTH = 8

export function validateSignIn({ login, password }) {
  const errors = {}
  if (!login.trim()) errors.login = 'Enter your username or email.'
  if (!password) errors.password = 'Enter your password.'
  return errors
}

export function validateSignUp({ username, email, password, confirmPassword }) {
  const errors = {}
  if (!username.trim()) errors.username = 'Enter a username.'
  else if (/\s/.test(username.trim())) errors.username = 'A username cannot contain spaces.'
  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!isEmail(email)) errors.email = 'Enter a valid email address, like name@example.com.'
  if (!password) errors.password = 'Create a password.'
  else if (password.length < PASSWORD_MIN_LENGTH) {
    errors.password = `Use at least ${PASSWORD_MIN_LENGTH} characters.`
  }
  if (!confirmPassword) errors.confirmPassword = 'Repeat your password.'
  else if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.'
  return errors
}

// PROVISIONAL: PDF only, matching the notes in the draft site. Confirm accepted
// file types and size limit with the backend team.
export function validateNote({ course, semester, subjectCode, resourceType, title, file }) {
  const errors = {}
  if (!course) errors.course = 'Choose a course.'
  if (!semester) errors.semester = 'Choose a semester.'
  if (!subjectCode) errors.subjectCode = 'Choose a subject.'
  if (!resourceType) errors.resourceType = 'Choose a resource type.'
  if (!title.trim()) errors.title = 'Enter a title.'
  if (!file) errors.file = 'Choose a PDF file to upload.'
  else if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    errors.file = 'The file must be a PDF.'
  }
  return errors
}

export function validateFeedback({ message, rating }) {
  const errors = {}
  if (!message.trim()) errors.message = 'Write your feedback before sending.'
  if (rating !== '' && rating !== undefined && rating !== null) {
    const value = Number(rating)
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      errors.rating = 'Choose a rating from 1 to 5, or leave it blank.'
    }
  }
  return errors
}
