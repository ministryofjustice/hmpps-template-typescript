import type { Request, Response } from 'express'

import auditSearchRequest from './auditSearchRequest'
import { Services } from '../services'
import { AuditAction } from '../routes'

describe('auditSearchRequest', () => {
  const logAuditEvent = jest.fn()
  const next = jest.fn()

  const services = {
    applicationInfo: { gitRef: 'abc1234' },
    auditService: { logAuditEvent },
  } as unknown as Services

  const req = {
    id: 'request123',
    session: { activityId: 'activity123' },
    body: { searchTerm: 'X123456' },
  } as unknown as Request

  const res = {
    locals: {
      user: { username: 'user1', userRoles: ['ROLE_EXAMPLE'] },
    },
  } as unknown as Response

  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('logs an audit event with details from the request and user', async () => {
    await auditSearchRequest({ services, action: AuditAction.SEARCH_PRISONERS })(req, res, next)

    expect(logAuditEvent).toHaveBeenCalledWith({
      who: 'user1',
      correlationId: 'request123',
      activityId: 'activity123',
      what: 'SEARCH_PRISONERS',
      subjectType: 'SEARCH_TERM',
      subjectId: 'X123456',
      details: { build: 'abc1234', userRoles: ['ROLE_EXAMPLE'] },
    })
  })

  it('calls next after logging the audit event', async () => {
    await auditSearchRequest({ services, action: AuditAction.SEARCH_PRISONERS })(req, res, next)

    expect(next).toHaveBeenCalled()
  })

  it('does not audit when search query body param is missing', async () => {
    const reqWithoutSearchTerm = { body: {} } as unknown as Request

    await auditSearchRequest({ services, action: AuditAction.SEARCH_PRISONERS })(reqWithoutSearchTerm, res, next)
    expect(logAuditEvent).not.toHaveBeenCalled()
    expect(next).toHaveBeenCalled()
  })
})
