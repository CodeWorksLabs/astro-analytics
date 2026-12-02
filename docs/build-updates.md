# Keep Analytics current with builds

Opt in once in the consumer site's package.json:

```json
{
  "scripts": {
    "check": "astro check",
    "build": "astro-analytics build",
    "build:locked": "astro-analytics build --locked",
    "build:site": "astro build"
  }
}
```

Run `npm ci` and `npm run build`. The package-owned command refreshes Analytics
from npm's stable `latest` tag, saves the exact version and lockfile, then
continues with the freshly installed command. It runs `check`, `build:site`, and
`npm audit --omit=dev`. Peer constraints are enforced; dependency lifecycle hooks
are disabled during refresh. A prerelease on latest is rejected. Normal builds
need registry access and intentionally change the consumer's dependency files.

The Astro/Starlight integration does not install dependencies while Astro is
running. Existing sites only adopt this policy when they opt into the command;
installing the package alone does not change their build process.

Keep the resulting lockfile with the deployment artifact. The ignored receipt
`.local/astro-analytics-build.json` records success/failure, the actual Analytics
version and the successful lockfile hash. CI should retain that receipt and the
updated manifests; the command does not commit or push dependency updates.

To reproduce a previous build, restore its saved lockfile, run `npm ci` and
`npm run build:locked`. This is an explicit choice to skip refreshing, with the
same checks, compiler and audit. `build:site` is the underlying compiler, not the
verified release command. The package does not assign provider IDs or change
consent policy. Script presence and source tests do not establish ingestion.
