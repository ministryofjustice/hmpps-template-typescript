import { randomUUID } from 'crypto'
import type { RequestHandler } from 'express'

/**
 * Gives every signed-in session an activityId, which is sent with each audit event.
 * The value is a random UUID, never an Express session ID (`req.sessionId`) or the session cookie value
 */
export default function setUpAuditActivityId(): RequestHandler {
  return (req, _res, next) => {
    if (!req.session.activityId) {
      req.session.activityId = randomUUID()
    }
    next()
  }
}
