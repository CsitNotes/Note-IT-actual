import { request } from './client'

// POST /api/feedback/ needs a signed-in user (token sent by request()).
// The rating is optional; leave it out when the user did not pick one.
export function sendFeedback({ message, rating }) {
  const body = { message: message.trim() }
  if (rating !== '' && rating !== undefined && rating !== null) {
    body.rating = Number(rating)
  }
  return request('feedback', { json: body })
}
