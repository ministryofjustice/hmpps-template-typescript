import type { Request, Response } from 'express'
import setUpAuditActivityId from './setUpAuditActivityId'

jest.mock('crypto', () => ({ randomUUID: () => 'new-activity-id' }))

describe('setUpAuditActivityId', () => {
  const res = {} as Response
  const next = jest.fn()

  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('creates an activityId when the session does not have one', () => {
    const req = { session: {}, sessionID: 'session-id' } as unknown as Request

    setUpAuditActivityId()(req, res, next)

    expect(req.session.activityId).toEqual('new-activity-id')
    expect(next).toHaveBeenCalledWith()
  })

  it('keeps the same activityId for the rest of the session', () => {
    const req = { session: { activityId: 'existing-activity-id' } } as unknown as Request

    setUpAuditActivityId()(req, res, next)

    expect(req.session.activityId).toEqual('existing-activity-id')
    expect(next).toHaveBeenCalledWith()
  })
})
