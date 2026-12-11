import type { Request, Response } from 'express'
import setUpAuditActivityId from './setUpAuditActivityId'

describe('setUpAuditActivityId', () => {
  const res = {} as Response
  const next = jest.fn()

  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('creates an activityId when the session does not have one', () => {
    const req = { session: {}, sessionID: 'session-id' } as unknown as Request

    setUpAuditActivityId()(req, res, next)

    expect(req.session.activityId).not.toEqual(req.sessionID)
    expect(next).toHaveBeenCalledWith()
  })

  it('keeps the same activityId for the rest of the session', () => {
    const req = { session: { activityId: 'exisiting-activity-id' } } as unknown as Request

    setUpAuditActivityId()(req, res, next)

    expect(req.session.activityId).toEqual('exisiting-activity-id')
    expect(next).toHaveBeenCalledWith()
  })
})
