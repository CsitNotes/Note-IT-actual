// Route helpers, so links to a semester are built in one place.
export const semesterPath = (coursePath, number) => `${coursePath}/semester/${number}`

export const subjectPath = (coursePath, number, subjectId) =>
  `${semesterPath(coursePath, number)}/subject/${subjectId}`
