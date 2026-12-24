import { HmppsUser } from '../../interfaces/hmppsUser'

export declare module 'express-session' {
  /**
   * Declare that the session will potentially contain these additional fields
   * activityId links the audit events raised during one signed-in session, see setUpAuditActivityId
   */
  interface SessionData {
    returnTo: string
    activityId: string
  }
}

export declare global {
  namespace Express {
    interface User {
      username: string
      token: string
      authSource: string
    }

    interface Request {
      verified?: boolean
      id: string
      logout(done: (err: unknown) => void): void
    }

    interface Locals {
      user: HmppsUser
      cspNonce: string
      csrfToken: string
      asset_path: string
      applicationName: string
      environmentName: string
      environmentNameColour: string
      appInsightsConnectionString?: string
      appInsightsApplicationName?: string
      buildNumber?: string
    }
  }
}
