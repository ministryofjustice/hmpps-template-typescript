import type { AuthenticationClient } from '@ministryofjustice/hmpps-auth-clients'
import ExampleApiClient from '../data/exampleApiClient'
import ExampleService from './exampleService'

jest.mock('../data/exampleApiClient')

describe('ExampleService', () => {
  const exampleApiClient = new ExampleApiClient({} as AuthenticationClient) as jest.Mocked<ExampleApiClient>
  let exampleService: ExampleService

  beforeEach(() => {
    exampleService = new ExampleService(exampleApiClient)
  })

  it('should call getCurrentTime on the api client and return its result', async () => {
    const expectedTime = '2025-01-01T12:00:00Z'

    exampleApiClient.getCurrentTime.mockResolvedValue(expectedTime)

    const result = await exampleService.getCurrentTime()

    expect(exampleApiClient.getCurrentTime).toHaveBeenCalledTimes(1)
    expect(result).toEqual(expectedTime)
  })

  it('should call searchPrisoners on the api client and return its result', async () => {
    const expectedResults = [{ prisonerNumber: 'A1234BC', name: 'First Last' }]

    exampleApiClient.searchPrisoners.mockResolvedValue(expectedResults)

    const result = await exampleService.searchPrisoners('last', 'user1')

    expect(exampleApiClient.searchPrisoners).toHaveBeenCalledWith('last', 'user1')
    expect(result).toEqual(expectedResults)
  })
})
