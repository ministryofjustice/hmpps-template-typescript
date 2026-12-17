import ExampleApiClient from '../data/exampleApiClient'

export default class ExampleService {
  constructor(private readonly exampleApiClient: ExampleApiClient) {}

  getCurrentTime() {
    return this.exampleApiClient.getCurrentTime()
  }

  searchPrisoners(searchTerm: string, username: string) {
    return this.exampleApiClient.searchPrisoners(searchTerm, username)
  }
}
