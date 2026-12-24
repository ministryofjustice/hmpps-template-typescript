# Change log

**December 24th 2026** - Audit examples updated to follow the audit standard, using hmpps-audit-client 2.2.0

The audit examples now show the patterns services should copy when integrating with HMPPS Audit:

- every event sends an `activityId`, a random UUID kept on the session by `setUpAuditActivityId`
- the page view example sends `VIEW_EXAMPLE_PAGE` with `logAuditEvent`, replacing `logPageView` and its `PAGE_VIEW_`
  names
- the search example sends `SEARHC_PRISONERS` with the search term, and the README shows how to audit the results in
  one event, with the prisoner numbers in `details`.
- `who`, `correlationId` and `activityId` come from one helper, `auditContext`, so they are set the same way everywhere

The `Page` enum has been replaced by `AuditAction`. The README has a new Auditing section.

See PR [#880](https://github.com/ministryofjustice/hmpps-template-typescript/pull/880)

**December 22nd 2026** - Add TypeScript language server for editor and AI tooling

Added `typescript-language-server` as a dev dependency and a `.github/lsp.json` configuration so that LSP-aware tools
(such as GitHub Copilot CLI) can provide code intelligence for TypeScript out of the box.

See PR [#891](https://github.com/ministryofjustice/hmpps-template-typescript/pull/891)

**November 4th 2026** - Rename the asset map to stop it overriding the GOV.UK web app manifest

The esbuild asset map was written to `dist/assets/manifest.json`, which is served at `/assets/manifest.json` ahead of
the GOV.UK Frontend web app manifest referenced by `govuk/template.njk`. It is now written to
`dist/assets/asset-manifest.json` and `nunjucksSetup.ts` reads it from there.

Also removed unused images (`hmpps_logo_small.png`, `logo.svg`) and the local `favicon.ico`, so the GOV.UK Frontend
icons referenced by the page template are used instead.

See PR [#861](https://github.com/ministryofjustice/hmpps-template-typescript/pull/861)

**October 30th 2026** - Switch to Node 26 LTS

Move over to Node 26 now it is the current LTS version.

See PR [#857](https://github.com/ministryofjustice/hmpps-template-typescript/pull/857)

**September 25th 2026** - Using the latest version of npm 12 for build and test

Replacing the pinned version of npm 12.0.2 with the latest version of npm 12 to reduce cognitive load
of remembering to update the pinned version when a new version of npm 12 is released.

See PR [#830](https://github.com/ministryofjustice/hmpps-template-typescript/pull/830)

**September 24th 2026** - Enabling auto-shutdown for dev and preprod out of hours

Note: this requires a "scheduled-downtime.tf" service account in your dev and preprod namespaces.

See [here](https://github.com/ministryofjustice/hmpps-helm-charts/tree/main/charts/generic-service#scheduled-downtime) for more details.

See PR [#829](https://github.com/ministryofjustice/hmpps-template-typescript/pull/829)

**September 9th 2026** - Add user metadata to app insights telemetry

Basic user metadata is added to app insights telemetry out of the box, including the auth source specific user id,
the user UUID stored in HMPPS Auth and, for prison users, the activeCaseLoadId.  This should be considered the
minimal set of data to be added to telemetry for tactical audit and debugging user specific issues.

This uses the middleware provided by `@ministryofjustice/hmpps-azure-telemetry` 1.1.0.

See PR [#822](https://github.com/ministryofjustice/hmpps-template-typescript/pull/822)

**September 3rd 2026** - Enforce strict allowscripts

To ensure that builds fail if there are packages with scripts that haven't been explicitly allowed/denied.
Related npm docs [here](https://docs.npmjs.com/cli/v11/commands/npm-install#strict-allow-scripts).

See PR [#818](https://github.com/ministryofjustice/hmpps-template-typescript/pull/818)

**September 3rd 2026** - Enforce strict typing

Enforcing strict typescript typing and ensuring that all args are used

See PR [#817](https://github.com/ministryofjustice/hmpps-template-typescript/pull/817)

**August 26th 2026** - Adding audit client library

Removing the local version of the audit client and replacing with the hmpps-audit-client.

There's a breaking change: the `what` field has been replaced with `action`.
The audit client is disabled by default in the hosted version of the template project.

See PR [#810](https://github.com/ministryofjustice/hmpps-template-typescript/pull/810)

Or the diff [here](https://github.com/ministryofjustice/hmpps-template-typescript/compare/7382729%5E...8c85af6)

**August 19th 2026** - Allow setting default log level per environment

Provide a mechanism to specify the log level via environmental variables.
Note: this also changes the default log level to be `debug`

See PR [#804](https://github.com/ministryofjustice/hmpps-template-typescript/pull/804)

**August 14th 2026** - Move to npm 12

As part of this we can remove reliance on the [hmpps allowlist scripts library](https://github.com/ministryofjustice/hmpps-typescript-lib/tree/main/packages/npm-script-allowlist) as this functionality is included in npm.
See [here](https://docs.npmjs.com/cli/v12/commands/npm-install-scripts) for more information

Note: ensure `engine-strict=true` is set in .npmrc so installs fail on npm < 12; the allowlist script functionality relies on disabling `ignore-scripts`, which is unsafe in npm < 12.

See PR [#806](https://github.com/ministryofjustice/hmpps-template-typescript/pull/806)

Also see PR [#818](https://github.com/ministryofjustice/hmpps-template-typescript/pull/818) to force [strict script allowlisting](https://docs.npmjs.com/cli/v11/commands/npm-install#strict-allow-scripts).

**July 29th 2026** - Move to devsecops-hooks 2.0.2

There's been a big rewrite of the [secret scanner precommit hook](https://github.com/ministryofjustice/devsecops-hooks) to simplify things.

It now no longer uses docker which is much quicker but requires gitleaks to be installed locally on dev machines.

The hook will prevent the commit if gitleaks isn't installed and provide a prompt to visit: https://github.com/gitleaks/gitleaks#installing

For Mac users, gitleaks can be installed via brew: `brew install gitleaks`

See PR [#792](https://github.com/ministryofjustice/hmpps-template-typescript/pull/792)

**June 25th 2026** - Fancier wiremock interface

Should make it easier to write stubs correctly, especially when you want to match query parameters
(using `urlPattern` is sensitive to parameter order so is not very effective).

Since most apis will want a /health/ping stub, it’s convenient to have something to reuse and
for the health check integration tests to be simpler to update.

See PR [#774](https://github.com/ministryofjustice/hmpps-template-typescript/pull/774)

**June 25th 2026** - Fix appinsights logging

Logger was inadvertently being loaded before the azure-telemetry model, causing instrumentation to be incorrectly configured. Removing this logging fixes AppTraces reporting in Azure

See PR [#778](https://github.com/ministryofjustice/hmpps-template-typescript/pull/778)

**May 12th 2026** - Add codeql scan for typescript

Adding an action for codeql security scanning of the application source code

See PR [#742](https://github.com/ministryofjustice/hmpps-template-typescript/pull/742) and [#743](https://github.com/ministryofjustice/hmpps-template-typescript/pull/743)

**May 11th 2026** - Build docker image on PR branches

Moving to automatically build docker images on PR branches to more quickly identify issues which would result in broken deployments.

See PR [#738](https://github.com/ministryofjustice/hmpps-template-typescript/pull/738)

**April 23rd 2026** - Improve type safety

Update type definitions in the codebase so that they are compatible with strict mode if enabled in [tsconfig.json](/tsconfig.json).

See PR [#718](https://github.com/ministryofjustice/hmpps-template-typescript/pull/718)

**April 22nd 2026** - Remove npm from final image using new alpine-runtime image.

Consolidate to a 2-stage Docker build with an `alpine-runtime` final stage, removing npm from the shipped image, reducing attack surface, and limiting the number of vulnerabilities found by scanning tools.

See PR [#693](https://github.com/ministryofjustice/hmpps-template-typescript/pull/693)

**April 21st 2026** - Use .npmrc during docker build

Ensure repo `.npmrc` is present when building docker image to inherit security settings.

See PR [#719](https://github.com/ministryofjustice/hmpps-template-typescript/pull/719)

**April 14th 2026** - Move to Typescript v6.

See PR [#715](https://github.com/ministryofjustice/hmpps-template-typescript/pull/715)

**April 13th 2026** - Fix renovate config for stability days.

Ensure renovate config matches npmrc config for stability days

See PR [#711](https://github.com/ministryofjustice/hmpps-template-typescript/pull/711)

**March 30th 2026** - `.npmrc` security improvements.

Adding new support for:

* [disabling git dependencies](https://docs.npmjs.com/cli/v11/commands/npm-install#allow-git)
  * These can allow malicious actors to alias common executables with nefarious versions
* [Set a minimum release age of dependencies](https://docs.npmjs.com/cli/v11/commands/npm-install#min-release-age)
  * To reduce risk of incorporating maliciously published packages

To override min-release-age for manual audit fixes, might need to do: `npm audit fix --min-release-age=null`

See PR [#706](https://github.com/ministryofjustice/hmpps-template-typescript/pull/706)

**February 26th 2026** - Run lint, tests and type checking on package-lock changes.

There was an issue where precommit hooks weren't firing for package-lock changes.

See PR [#679](https://github.com/ministryofjustice/hmpps-template-typescript/pull/679)

**February 5th 2026** - Move over to use new version of pre-commit library.

The new version of the library moves away from pre-commit to [prek](https://prek.j178.dev/cli/), which is a rust port of [pre-commit](https://pre-commit.com/).

See pre-commit library README for more details of how to use [here](https://github.com/ministryofjustice/hmpps-typescript-lib/tree/main/packages/precommit-hooks).

See PR [#648](https://github.com/ministryofjustice/hmpps-template-typescript/pull/648)


**February 4th 2026** - Fix issue with running allowed scripts silently failing .

This fixes an issue where allowed scripts were not running on the docker image:

```
An error occurred: Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/.allowed-scripts.mjs' imported from /app/node_modules/@ministryofjustice/hmpps-npm-script-allowlist/dist/index.cjs.js
```

This was because the allowlist config file wasn't being copied onto the docker image and this was silently failing

See PR [#665](https://github.com/ministryofjustice/hmpps-template-typescript/pull/665)

**January 6th 2026** - Fix asset build bug.

This fixes an issue where every second asset build would result in this error:

```
ℹ  Typecheck started…
[ESBuild] ✘ [ERROR] Invalid option from onStart() callback in plugin "clean": "0" [plugin clean]
[ESBuild]
[ESBuild]     node_modules/esbuild/lib/main.js:259:12:
[ESBuild]       259 │       throw new Error(`Invalid option ${where}: ${quote(key)}`);
```

deleteSync would return an array which esbuild baulks at. It would succeed the second time as the files were already deleted.

See PR [#648](https://github.com/ministryofjustice/hmpps-template-typescript/pull/648)

**December 12th 2025** - Updating shared linting library to 1.0.2.

Updating: `@ministryofjustice/eslint-config-hmpps@1.0.1` -> `@ministryofjustice/eslint-config-hmpps@1.0.2`

This has an improvement which means `.allowed-scripts.mjs` no longer needs to be added to `extraPathsAllowingDevDependencies` in `eslint.config.mjs` config.

See PR [#643](https://github.com/ministryofjustice/hmpps-template-typescript/pull/643)

**December 4th 2025** - Move to use shared HMPPS typescript base image

Replaced the custom Node.js base image setup with the standardized `hmpps-node:24-alpine` base image from GitHub Container Registry `hmpps-base-container-images`. This simplifies maintenance and ensures consistency across projects.

See PR [#638](https://github.com/ministryofjustice/hmpps-template-typescript/pull/638)

**December 2nd 2025** - Remove mocha-junit-reporter and reporter-config.json.

The reporter was used for cypress (as cypress is built on top of Mocha) so is no longer needed as we have switched to playwright.

See PR [#636](https://github.com/ministryofjustice/hmpps-template-typescript/pull/636)

**December 2nd 2025** - Remove body-parser.

Body-parser is no longer referenced in the template.
`setupRequestParsing.ts` - seems to do what body-parser would have done, but uses express provided functions.

See PR [#635](https://github.com/ministryofjustice/hmpps-template-typescript/pull/635)

**November 28th 2025** - Adding @ministryofjustice/hmpps-npm-allow-scripts.

Adding script allowlist library to provide some level of protection against supply chain attacks.

Developers and build agents will need to run `npm run setup` rather than `npm install` or `npm ci` as otherwise, necessary `postinstall` scripts may not be run.

See [here](https://github.com/ministryofjustice/hmpps-typescript-lib/blob/main/packages/npm-script-allowlist/README.md) for more information.

See PR [#632](https://github.com/ministryofjustice/hmpps-template-typescript/pull/632)

**November 27th 2025** - Include activeCaseLoadId for prison users in app insights instrumentation.

Following on from the previous change to add username and authSource, this change is to add the activeCaseLoadId
only for prison users with that property set.

See PR [#631](https://github.com/ministryofjustice/hmpps-template-typescript/pull/631)

**November 26th 2025** - Include username and authSource in app insights instrumentation.

To ensure adequate tracking and monitoring of user activities within applications built using the
hmpps-template-typescript, we have enhanced the Application Insights integration to include both the username and
authSource in the telemetry data.

This PR also prevents requests for things like static assets or health endpoints from being logged to help reduce
app insights data usage as well as SQS dependency logging.

See PR [#629](https://github.com/ministryofjustice/hmpps-template-typescript/pull/629)

**November 21st 2025** - Fix ESBuild watch mode

Changes to nunjucks templates weren't triggering a rebuild - this fixes that.

See PR [#621](https://github.com/ministryofjustice/hmpps-template-typescript/pull/621)

**November 18th 2025** - Fix GHA push option

The pipeline workflow contains an optional 'push' parameter to indicate whether the image generated during its build step should be pushed to gchr.io.
It can only be provided when triggering the workflow manually.

This should have been implemented as a coalesce operator but instead used `|| true`, meaning it was never false.

See PR [#615](https://github.com/ministryofjustice/hmpps-template-typescript/pull/615)

**November 6th 2025** - Cleanup prettier

Removed unused prettier configuration file `prettierc.json` due to prettier rules being superseded by those defined in `eslint-config-hmpps`, and removed unused prettier dependencies

See PR [#609](https://github.com/ministryofjustice/hmpps-template-typescript/pull/609)

**October 29th 2025** - Move to node 24

Node 24 is now LTS. Notes [here](https://nodejs.org/en/blog/release/v24.11.0)

See PR [#607](https://github.com/ministryofjustice/hmpps-template-typescript/pull/607)

**October 28th 2025** - Build process/ESBuild refactoring

Refactored build process to leverage ESBuild’s native watch and rebuild features, removing need for `chokidar` and `concurrently`, and improved watch mode stability for Node/Express. Builds should now be even faster, typechecking too, and the Express server should no longer crash the whole process on an uncaught exception.

See PR [#603](https://github.com/ministryofjustice/hmpps-template-typescript/pull/603)

**October 27th 2025** - Switch to Playwright for E2E testing

Refactored end-to-end testing to use Playwright instead of Cypress. All existing E2E tests have been migrated to Playwright, and Cypress dependencies removed. GitHub Actions have been updated to use the new testing framework. Mocks/stubs have been reworked as appropiate.

See PR [#584](https://github.com/ministryofjustice/hmpps-template-typescript/pull/584)

**September 28th 2025** - Cleaned up web-session middleware

Removed middleware for keeping Redis cache alive. express-web-session handles this automatically, so this can be safely removed.

See PR [#593](https://github.com/ministryofjustice/hmpps-template-typescript/pull/593)

**August 27th 2025** - Extract Jest and lint-staged configuration to separate files

Moved Jest and lint-staged configuration from `package.json` to dedicated config files (`jest.config.mjs` and `lint-staged.config.mjs`) for better maintainability.

See PR [#582](https://github.com/ministryofjustice/hmpps-template-typescript/pull/582)

**August 7th 2025** - Upgrading chokidar to v4 meant the paths needed changing.

See PR [#575](https://github.com/ministryofjustice/hmpps-template-typescript/pull/575)

See https://www.npmjs.com/package/chokidar#upgrading for details

**June 23rd 2025** - Moving to version 0.0.1 of shared libraries

See PR [#559](https://github.com/ministryofjustice/hmpps-template-typescript/pull/559)

**June 17th 2025** - Add precommit hook

Adding the [precommit library](https://github.com/ministryofjustice/hmpps-typescript-lib/tree/main/packages/precommit-hooks).

See PR [#556](https://github.com/ministryofjustice/hmpps-template-typescript/pull/556)

**April 10th 2025** - Remove AgentConfig and ApiConfig

These both have now been removed as they are part of the hmpps-rest-clients [shared library](https://github.com/ministryofjustice/hmpps-typescript-lib).

**April 9th 2025** - Remove RestClient and SanitisedError

These both have now been removed as they are part of the hmpps-rest-clients [shared library](https://github.com/ministryofjustice/hmpps-typescript-lib).

**April 2nd 2025** - Replace HMPPS Auth and Token Verification API

As part of the [shared libraries](https://github.com/ministryofjustice/hmpps-typescript-lib), we have introduced
hmpps-auth-clients, a standardized solution for handling RESTful interactions with HMPPS Auth and
the Token Verification API.

This update has allowed us to significantly streamline and simplify the existing authentication and verification logic in the template.

For more details, see PR [#525](https://github.com/ministryofjustice/hmpps-template-typescript/pull/525),
or the [@ministryofjustice/hmpps-auth-clients](https://github.com/ministryofjustice/hmpps-typescript-lib/tree/main/packages/auth-clients) package


**March 7th 2025** - Fix issue with AppInsights

Requests for routes that define multiple patterns were failing to be processed by appinsights and were not being exported e.g:

```ts
get(['/', '/:monitorType/:monitorName'], async (req, res) => {..
```

This would coerce the array into a string and fail with an error from app insights complaining about not accepting `,`s

This now reports these kind of paths as an operation with a name like:

`GET "/" | "/:monitorType/:monitorName"`

See PR [#521](https://github.com/ministryofjustice/hmpps-template-typescript/pull/521)

**November 29th 2024** - Moving to the new monitoring library

There's a new set of [shared libraries](https://github.com/ministryofjustice/hmpps-typescript-lib) which should allow us to share code more efficiently than current approaches.

The first of these is a [new library](https://github.com/ministryofjustice/hmpps-typescript-lib/tree/main/packages/monitoring) which wraps the 3 common endpoints used for monitoring and strives to ensure that services have health monitoring of it's dependencies.

The library will attempt to self-install itself by running it via npx: `npx @ministryofjustice/hmpps-monitoring`

It will then prompt you to perform some manual tasks - if you have stub tests for your health endpoints you might need add some additional stubbing.

See PR [#479](https://github.com/ministryofjustice/hmpps-template-typescript/pull/479)

**November 18th 2024** - Moving away from csurf and to csrf-sync

[csurf](https://www.npmjs.com/package/csurf) has been deprecated for some time and this removes that dependency and implements the [synchronizer token pattern](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#transmissing-csrf-tokens-in-synchronized-patterns) using [csrf-sync](https://www.npmjs.com/package/csrf-sync).

**Note:** Previously csurf used to generate new tokens on every request. The new library generates tokens once per session which is preferrable due to the extra calls to redis that per-request would generate. It is possible to force a refresh/revocation of a token by explicitly calling: `req.csrfToken(true)`

See PR [#481](https://github.com/ministryofjustice/hmpps-template-typescript/pull/481)

**November 5th 2024** - Disable 301 redirects on missing static content folders

Previously a non-existent static resource returned a 301 without the appropriate CSP response header.
Now it will return a 404 with the correct header. This was an issue flagged by ZAP

See PR [#383](https://github.com/ministryofjustice/hmpps-template-typescript/pull/383)

**October 29th 2024** - Move to node 22

Node 22 is now LTS. Notes [here](https://nodejs.org/en/blog/announcements/v22-release-announce)

See PR [#474](https://github.com/ministryofjustice/hmpps-template-typescript/pull/474)

**September 25th 2024** - Removing dependency on dotenv

Removing dependency on [dotenv](https://www.npmjs.com/package/dotenv).
Use Node's `-env-file` [mechanism](https://nodejs.org/dist/latest-v20.x/docs/api/cli.html#--env-fileconfig) instead of requiring the dotenv module.

See PR [#441](https://github.com/ministryofjustice/hmpps-template-typescript/pull/441)

**September 25th 2024** - Removing dependency on uuid

Removing dependency on [uuid](https://www.npmjs.com/package/uuid).
Use Node's `crypto.randomUUID()` instead of requiring the uuid module - there's no need if just using v4 UUIDs.

See PR [#439](https://github.com/ministryofjustice/hmpps-template-typescript/pull/439)

**September 19th 2024** - Renaming config domain

The `config.domain` property has been renamed to `config.ingressUrl` to reflect the fact that it should be set to a URL
rather than just a domain name.

See PR [#435](https://github.com/ministryofjustice/hmpps-template-typescript/pull/435)

**September 6th 2024** - Authentication and credentials tidy-up

We have recently tidied up some of the authentication process. To begin with, we added default credentials in HMPPS Auth
(PR: [hmpps-auth#1777](https://github.com/ministryofjustice/hmpps-auth/pull/1777)) to support the template project
out of the box. The necessary updates for using these credentials were made in
PR: [#412](https://github.com/ministryofjustice/hmpps-template-typescript/pull/412) and
PR: [#414](https://github.com/ministryofjustice/hmpps-template-typescript/pull/414). We also updated the documentation
to clarify the OIDC/OAuth2 process.

Additionally, we cleaned up both the authentication middleware and the user details population middleware. These changes
can be found in PR: [#413](https://github.com/ministryofjustice/hmpps-template-typescript/pull/413) and
PR: [#415](https://github.com/ministryofjustice/hmpps-template-typescript/pull/415).

As part of this change we also renamed the env var names used for configuring our client's credentials. It was felt that the previous names were confusing/misleading.

We've now renamed the client that is used to authenticate new users using the auth code oauth2 grant:

```
API_CLIENT_ID -> AUTH_CODE_CLIENT_ID
API_CLIENT_SECRET -> AUTH_CODE_CLIENT_SECRET
```

and we've renamed the client used to request tokens using the client credentials grant as follows:

```
SYSTEM_CLIENT_ID -> CLIENT_CREDS_CLIENT_ID
SYSTEM_CLIENT_SECRET -> CLIENT_CREDS_CLIENT_SECRET
```

---

**July 13th 2024** - ESBuild and asset caching improvements

We have recently introduced several enhancements to the ESBuild process to improve stability, logging, and basic type annotations. These are part of

PR: [#388](https://github.com/ministryofjustice/hmpps-template-typescript/pull/388) and PR: [#378](https://github.com/ministryofjustice/hmpps-template-typescript/pull/378)

Additionally, we have integrated a new and improved process for handling asset cache-busting. Previously, we appended a query string representing the build number or Git commit hash to our assets for cache-busting. With the recent introduction of ESBuild, we have implemented a more common asset-revving solution, using the hash of the asset in the asset's output filename, like `/assets/js/app.UG7VY7MS.js`.

In brief, this implementation creates a `manifest.json` file during the asset build process, which maps the original asset name to it's new rev'd name. We then use the assetMap filter, introduced as part of this PR, to match the original asset names to their hashed versions, like so

`<script type="module" src="{{ '/assets/js/app.js' | assetMap }}"></script>`

To see the full conversation see the #typescript slack channel

PR: [#377](https://github.com/ministryofjustice/hmpps-template-typescript/pull/377)

---

**July 11th 2024** – Remove Typescript outdated checks

We originally added these checks to the template project to try to nudge people into performing major version updates rather than solely focusing on security patches.
This has led to a lot of confusion and queries from teams asking why we're enforcing these draconian checks.
Previously we added some guidance suggesting developers remove it but this was not generally read.

Rather than add to the complexity of the rewrite script we've decided to remove these checks entirely.

PR: [#388](https://github.com/ministryofjustice/hmpps-template-typescript/pull/388)

---

**June 19th 2024** – Add ESBuild!

This is a bit of a WiP but rapidly speeds up the time to redeploy on changes. It does that by running typescript compiler in a side channel.
It's worth adopting now but there are subsequent commits and changes that will continue to be integrated to improve this.

To see the full conversation see the #typescript slack channel

PR: [#375](https://github.com/ministryofjustice/hmpps-template-typescript/pull/375)

---

**May 22nd 2024** – Remove prometheus metrics middleware and metrics app. We had discussed that very few teams actually go on to set up a dashboard to surface the information and tend to use application insights instead for the information. In addition it had also caused a memory leak and production issues (manifesting in increased 502 error rates) in at least two applications that had inherited from the template so it seems wise to remove this tooling by default.

PR: [#365](https://github.com/ministryofjustice/hmpps-template-typescript/pull/365)

---

**May 10th 2024** – Derive user details from the `authorization_code` "user" token instead of making an API call to `hmpps-manage-users-api`, thereby removing an unnecessary dependency.

PR: [#352](https://github.com/ministryofjustice/hmpps-template-typescript/pull/352)

---

**February 29th 2024** – Use same node version for outdated check and security scan. This currently defaults to node 16

PR: [#321](https://github.com/ministryofjustice/hmpps-template-typescript/pull/321)

---

**February 15th 2024** – Move over to use Debian 12 based image (bookworm)

PR: [#316](https://github.com/ministryofjustice/hmpps-template-typescript/pull/316)

---

**January 9th 2024** – Move over to Gov UK Frontend 5.0 and MoJ Frontend 2.0

Note, this removed support for IE8,9,10 etc.

PR: [#297](https://github.com/ministryofjustice/hmpps-template-typescript/pull/297)

---

**November 29th 2023** – Remove getUserRoles as an api call and add as decoded from the token #274

This is to encourage services not to make additional calls to retrieve a user's role information.
Usually roles are cached with the session meaning that the user has to log out and in again to bring in changes to roles - as user details are also cached this will not change this behaviour.

PR: [#274](https://github.com/ministryofjustice/hmpps-template-typescript/pull/274)

---

**November 29th 2023** – Use in-memory token store when developing locally

PR: [#273](https://github.com/ministryofjustice/hmpps-template-typescript/pull/273)

---

**November 6th 2023** – Add HMPPS Manage Users API to health checks

PR: [#255](https://github.com/ministryofjustice/hmpps-template-typescript/pull/255)

---

**October 27th 2023** – Update to 4.0.0 of `jwt-decode` module

This had breaking changes and required an update to the import statement

PR: [#252](https://github.com/ministryofjustice/hmpps-template-typescript/pull/252)

---

**October 27th 2023** – Update application to use node.js version 20 and npm version 10

Application updated to node 20.8 along with one minor node module tweaks

PR: [#249](https://github.com/ministryofjustice/hmpps-template-typescript/pull/249)

---

**October 25th 2023** – Replace deprecated HMPPS Auth API endpoints with calls to HMPPS Manage Users API

`/api/user/me` -> `/users/me` <br>
`/api/user/me/roles` -> `/users/me/roles`

PR: [#247](https://github.com/ministryofjustice/hmpps-template-typescript/pull/247)

---

**October 4th 2023** – Improve REST client and propagate user types into `res.locals`

The base REST client now supports GET, DELETE, PATCH, POST, PUT methods all allowing query parameters
and generic response types.

The user object built by `setUpCurrentUser` middleware is exposed in `res.locals` of request handlers
preventing the need for type assertions.

PR: [#238](https://github.com/ministryofjustice/hmpps-template-typescript/pull/238)

---

**September 28th 2023** - Add in environment name to the header

For dev and pre-prod we now display the environment name in the header to let people know that the service isn't
production. This brings the template into line with the new micro frontend components header.

---

**September 22nd 2023** - Ensure health/info endpoints are the same information as the Kotlin templates

As part of the work on the [service catalogue](https://hmpps-developer-portal.hmpps.service.justice.gov.uk/products) we are trying to ensure all services and applications present standard `/health` and `/info` endpoints. As the Kotlin template is provided with a standard set of information as part of Spring Boot, it made sense to make sure the Typrscript template was made to match. This ensures these endpoints can be processed programmatically without needing to know what format the information is being presented.

For more details ask on the `#hmpps-service-catalogue channel`.

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/231)

---

**August 3rd 2023** - Add /info endpoint and expose product ids

As part of the work on the [service catalogue](https://hmpps-developer-portal.hmpps.service.justice.gov.uk/products) we are giving all applications their own product id.
This change adds a new info endpoint to expose this id in a consistent place.

For more details ask on the `#hmpps-service-catalogue channel`.

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/212)

---

**June 9th 2023** - Do not retry POST requests by default

It's not safe to retry idempotent calls as this introduces the risk of creating multiple resources. This fix changes the default to not carry out any retries but allows switching on retrying if desired.

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/197)

---

**April 13th 2023** - Caching fix

Asset caching was only set to 20 seconds. This fix changes the default to 1 hour which has a profound effect on the number of requests the application serves.

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/178)

---

**April 4th 2023** - Remove unnecessary build step

There was an additional unnecessary build step as part of start:dev npm task. This more than doubled the start time on the initial run.

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/172)

---

**March 20th 2023** - CSP fix for redirects during POST on session timeout

Updates the Content Security Policy to fix issues when users would be stuck on pages after submitting a form after their session times out. (Lots more detail in the PR)

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/170)

---

**February 3rd 2023** - Revert multi build docker image

Multibuild docker images ended up taking a very long time after the upgrade to node 18 (1hr+). Some work needs to be done to move to support multi host builds in our circle orb, in the meantime we’ve removed this and are just building images solely for deployment.

PR: [here](https://github.com/ministryofjustice/hmpps-template-typescript/pull/149)
