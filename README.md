# Analytics for Astro

Add Fathom, Plausible, Google Analytics 4, Matomo or Umami to an Astro or
Starlight site. Configure one provider or several together and use one browser
API to send custom events.

The integration handles pageviews on ordinary pages and Astro ClientRouter
navigation. It also lets your consent interface grant or withdraw tracking
permission without reloading the page.

## Get started

- [Install and configure an Astro site](docs/getting-started.md)
- [Use the Starlight plugin](docs/starlight.md)
- [Connect providers](docs/configuration.md)
- [Send custom events](docs/events.md)
- [Check tracking and troubleshoot](docs/verification-and-troubleshooting.md)

Install the stable release with `npm install --save-exact @codeworkslabs/astro-analytics@0.2.0`.
See [Versions and availability](docs/versioning-and-releases.md) for supported
versions and upgrade instructions.

## A small example

After [installing the package](docs/getting-started.md#1-install-the-package),
add it to your Astro configuration:

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import analytics from "@codeworkslabs/astro-analytics";

export default defineConfig({
  integrations: [analytics({
    providers: [{ name: "fathom", siteId: "YOUR-SITE-ID" }],
    events: true,
  })],
});
```

This example starts tracking immediately. See [Pageviews and privacy](docs/runtime-and-safety.md)
to wait for consent or exclude sensitive URLs.

Custom events report whether each local adapter accepted the call, not whether
its server received it. Your site supplies its consent UI and persistence;
the integration does not include an event queue or retry service.

## More information

[API reference](docs/api-reference.md) Â· [Contributing](docs/development.md) Â·
[Release notes](CHANGELOG.md)

## Build-time updates

Version 0.2.0 includes an opt-in [package-owned build command](docs/build-updates.md). It refreshes the stable package before Astro starts, then checks, builds and audits the consumer. Existing consumers keep their current build process until they opt in.
