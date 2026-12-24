import { Router } from 'express'

import type { Services } from '../services'
import auditSearchRequest from '../middleware/auditSearchRequest'
import auditContext from '../utils/auditContext'

export enum AuditAction {
  VIEW_EXAMPLE_PAGE = 'VIEW_EXAMPLE_PAGE',
  SEARCH_PRISONERS = 'SEARCH_PRISONERS',
  VIEW_PRISONER_SEARCH_RESULTS = 'VIEW_PRISONER_SEARCH_RESULTS',
}

export default function routes(services: Services): Router {
  const { auditService, exampleService } = services
  const router = Router()

  router.get('/', async (req, res, _next) => {
    await auditService.logAuditEvent({
      ...auditContext(req, res),
      what: AuditAction.VIEW_EXAMPLE_PAGE,
      subjectType: 'NOT_APPLICABLE',
    })

    const currentTime = await exampleService.getCurrentTime()
    return res.render('pages/index', { currentTime })
  })

  // Example of an audited route.
  router.post(
    '/perform-search',
    auditSearchRequest({ services, action: AuditAction.SEARCH_PRISONERS }),
    async (_req, res, _next) => {
      return res.redirect('/')
    },
  )

  return router
}
