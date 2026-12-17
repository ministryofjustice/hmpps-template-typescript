import { Request, Response } from 'express'
import type { AuditEvent } from '@ministryofjustice/hmpps-audit-client'

export type AuditContext = Pick<AuditEvent, 'who' | 'correlationId' | 'activityId'>

export default function auditContext(req: Request, res: Response): AuditContext {
  return {
    who: res.locals.user.username,
    correlationId: req.id,
    activityId: req.session.activityId,
  }
}
