# Versioning and releases

## Current availability

The current release candidate is `@codeworkslabs/astro-analytics@0.1.0-rc.1`.
Install it in your site with:

```sh
npm install @codeworkslabs/astro-analytics@0.1.0-rc.1
```

The npm distribution tag is `rc`. Pin the exact version for a reproducible
trial. The [GitHub release](https://github.com/CodeWorksLabs/astro-analytics/releases/tag/v0.1.0-rc.1)
also provides the package tarball and its checksum. See
[Getting started](getting-started.md) for the complete setup.

## Supported versions

| Software | Accepted version |
| --- | --- |
| Node.js | 22.18.0 or later, also meeting your Astro version's requirements |
| Astro | `>=7.3.2 <8` |
| Starlight, when used | `>=0.41.11 <0.43` |
| Umami tracker, when used | 3.2.0 or later |

Starlight is not required for plain Astro sites. Accepted ranges describe what
the package allows; they do not mean every combination has been tested. The
[contributor guide](development.md) lists the versions used for the current
source checks.

## What the version means

Analytics for Astro uses [Semantic Versioning](https://semver.org/). A suffix
such as `alpha.25` identifies a prerelease. An `rc.1` suffix identifies a
release candidate intended for final validation before the matching stable
version. A preview's API can still change; read the release notes before upgrading.

After 1.0.0, patch versions are for compatible fixes, minor versions add
compatible functionality, and major versions can change the public contract.
Astro and Starlight compatibility is listed separately from the package version.

## Upgrade an existing installation

1. Read the [release notes](../CHANGELOG.md) for configuration or behavior changes.
2. Run `npm install @codeworkslabs/astro-analytics@0.1.0-rc.1` in your site.
3. If replacing a vendored alpha, remove its obsolete tarball only after checking
   that nothing else references it and retaining your rollback copy.
4. Commit the updated package and lock files together.
5. Build and test before deploying. Confirm pageviews and custom events again.

Keep the previous site revision and package available if you need to roll back.
Do not reuse a published package version for different contents.

## For release maintainers

Version numbers, source tags and package publication are separate steps. A
release uses an immutable annotated Git tag `v<VERSION>` and a matching GitHub
Release. An npm release, when published, uses that same version. Prereleases
belong on a prerelease distribution tag rather than `latest`.

The package publishes publicly with the `rc` tag for this prerelease. Qualify the
exact tarball in Astro and Starlight before publishing; see
[Contributing and testing](development.md).
