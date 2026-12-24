import type { RequestHandler } from 'express'
import { Services } from '../services'
import type { AuditAction } from '../routes'
import auditContext from '../utils/auditContext'

/**
 * Example middleware which audits search requests with the correct subject.
 * This can be adapted to handle different subject types, reading offender identifiers from the path or session where appropriate.
 *
 * The event is sent before the search runs, so the attempt is recorded even if the search then fails
 * See the Auditing section of the README for how to audit the results once your service has a real search.
 */
export default function auditSearchRequest({
  services,
  action,
}: {
  services: Services
  action: AuditAction
}): RequestHandler {
  const { auditService, applicationInfo } = services

  return async (req, res, next) => {
    const { user } = res.locals

    const searchTerm = req.body?.searchTerm
    if (typeof searchTerm === 'string') {
      await auditService.logAuditEvent({
        ...auditContext(req, res),
        what: action,
        subjectType: 'SEARCH_TERM',
        subjectId: searchTerm,
        details: { build: applicationInfo.gitRef, userRoles: user.userRoles },
      })
    }

    next()
  }
}
