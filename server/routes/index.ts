import { Router } from 'express'

import type { Services } from '../services'
import auditSearchRequest from '../middleware/auditSearchRequest'
import auditContext from '../utils/auditContext'

export enum AuditAction {
  VIEW_EXAMPLE_PAGE = 'VIEW_EXAMPLE_PAGE',
  SEARCH_PRISONERS = 'SEARCH_PRISONERS',
  VIEW_PRISONER_SEARCH_RESULT = 'VIEW_PRISONER_SEARCH_RESULT',
}

export default function routes(services: Services): Router {
  const { auditService, exampleService } = services
  const router = Router()

  router.get('/', async (req, res, _next) => {
    await auditService.logAuditEvent({
      ...auditContext(req, res),
      what: AuditAction.VIEW_PRISONER_SEARCH_RESULT,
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
      const searchTerm = _req.body?.searchTerm
      if (typeof searchTerm !== 'string') {
        return res.redirect('/')
      }

      const prisoners = await exampleService.searchPrisoners(searchTerm, res.locals.user.username)

      await Promise.all(
        prisoners.map(prisoner =>
          auditService.logAuditEvent({
            ...auditContext(_req, res),
            what: AuditAction.VIEW_PRISONER_SEARCH_RESULT,
            subjectType: 'PRISONER_ID',
            subjectId: prisoner.prisonerNumber,
          }),
        ),
      )

      return res.render('pages/searchResults', { searchTerm, prisoners })
    },
  )

  return router
}
