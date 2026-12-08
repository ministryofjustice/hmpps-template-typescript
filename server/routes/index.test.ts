import type { Express } from 'express'
import { AuditService } from '@ministryofjustice/hmpps-audit-client'
import request from 'supertest'
import { appWithAllRoutes, user } from './testutils/appSetup'
import ExampleService from '../services/exampleService'
import ExampleApiClient from '../data/exampleApiClient'
import { AuditAction } from '.'

jest.mock('@ministryofjustice/hmpps-audit-client')
jest.mock('../services/exampleService')

const auditService = new AuditService({} as never) as jest.Mocked<AuditService>
const exampleService = new ExampleService({} as ExampleApiClient) as jest.Mocked<ExampleService>

const auditIds = {
  who: user.username,
  correlationId: '4d0fd4da-ecc1-454d-8308-cdee6b8b91f7',
  activityId: 'b70fd4da-ecc1-454d-8308-cdee6b8b91f7',
}

let app: Express

beforeEach(() => {
  app = appWithAllRoutes({
    services: {
      auditService,
      exampleService,
    },
    userSupplier: () => user,
  })
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('GET /', () => {
  it('should render index page', () => {
    auditService.logAuditEvent.mockResolvedValue(undefined)
    exampleService.getCurrentTime.mockResolvedValue('2025-01-01T12:00:00.000')

    return request(app)
      .get('/')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('This site is under construction...')
        expect(res.text).toContain('The time is currently 2025-01-01T12:00:00.000')
        expect(auditService.logAuditEvent).toHaveBeenCalledWith({
          ...auditIds,
          what: AuditAction.VIEW_PRISONER_SEARCH_RESULT,
          subjectType: 'NOT_APPLICABLE',
        })
        expect(auditService.logPageView).not.toHaveBeenCalled()
        expect(exampleService.getCurrentTime()).toHaveBeenCalled()
      })
  })

  it('service errors are handled', () => {
    auditService.logAuditEvent.mockResolvedValue(undefined)
    exampleService.getCurrentTime.mockRejectedValue(new Error('Some problem calling external api!'))

    return request(app)
      .get('/')
      .expect('Content-Type', /html/)
      .expect(500)
      .expect(res => {
        expect(res.text).toContain('Some problem calling external api!')
      })
  })
})

describe('POST /perform-search', () => {
  const searchEvent = {
    ...auditIds,
    what: 'SEARCH_PRISONERS',
    subjectType: 'SEARCH_TERM',
    subjectId: 'smith',
    details: { build: 'abc123', userRoles: [] as string[] },
  }

  it('should audit the search and every result returned, then render the result', () => {
    exampleService.searchPrisoners.mockResolvedValue([
      { prisonerNumber: 'A1234BC', name: 'John Smith' },
      { prisonerNumber: 'B1234BD', name: 'Jane Smith' },
    ])

    return request(app)
      .post('/perform-search')
      .send({ searchTerm: 'smith' })
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('A1234BC')
        expect(res.text).toContain('Jane Smith')
        expect(exampleService.searchPrisoners).toHaveBeenCalledWith('smith', user.username)
        expect(auditService.logAuditEvent.mock.calls.map(([event]) => event)).toEqual([
          searchEvent,
          { ...auditIds, what: 'VIEW_PRISONER_SEARCH_RESULT', subjectType: 'PRISONER_ID', subjectId: 'A1234BC' },
          { ...auditIds, what: 'VIEW_PRISONER_SEARCH_RESULT', subjectType: 'PRISONER_ID', subjectId: 'B1234BD' },
        ])
      })
  })
})
