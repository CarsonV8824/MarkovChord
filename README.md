# MarkovChord

A website where users add onto chords using markov chains.

# Tech Stack

- Node.js
- TypeScript
- C++
- SQLite
- EJS
- Python

# Packages and Tools

## Runtime npm packages

| Package | Declared version | Purpose |
| --- | --- | --- |
| `cors` | `^2.8.6` | Configure cross-origin API access |
| `dotenv` | `^18.0.10` | Load environment variables from `.env` |
| `ejs` | `^7.0.2` | Render server-side HTML templates |
| `express` | `^5.3.0` | HTTP server and routing |
| `express-rate-limit` | `^8.7.6` | Rate-limit API requests |
| `express-session` | `^1.19.0` | Maintain user sessions |
| `node-addon-api` | `^8.9.2` | Node.js bindings for the C++ native addon |

## Development and test npm packages

| Package | Declared version | Purpose |
| --- | --- | --- |
| `@types/cors` | `^2.8.19` | TypeScript definitions for `cors` |
| `@types/ejs` | `^3.1.5` | TypeScript definitions for EJS |
| `@types/express` | `^5.0.6` | TypeScript definitions for Express |
| `@types/express-session` | `^1.19.0` | TypeScript definitions for `express-session` |
| `@types/node` | `^26.6.12` | TypeScript definitions for Node.js |
| `node-gyp` | `^13.2.0` | Build the native C++ addon |
| `tsx` | `^4.23.16` | Run and watch TypeScript source files |
| `typescript` | `^7.1.2` | TypeScript compiler |
| `vitest` | `^5.1.2` | Run the TypeScript test suite |

## Other dependencies and built-in technologies

- **Chart.js** - loaded from jsDelivr in the EJS pages for charts; it is not an npm dependency.
- **Python `requests`** - used by the API test scripts; it is not declared in a Python dependency file.
- **C++ Standard Library** - data structures, file handling, sorting, and random distributions.
- **Node.js built-ins** - `node:sqlite`, `node:fs`, `node:path`, `node:url`, and `node:module`.

## Render deployment

The included `render.yaml` configures a Node.js web service. When creating the Render service,
use the Blueprint workflow so Render picks up this configuration. The build runs
`npm ci --include=dev` followed by `npm run build:native`; the native addon is compiled for
Render's Linux environment and copied to `src/native/addon.node` before the app starts.

The `build:native` script uses `node-gyp`, so the host must have its platform's C++ build tools
available. GitHub Actions builds and tests the addon on Linux, macOS, and Windows. Render
deploys after CI checks pass.

For local development, set `url` in `.env` to the website origin (for example,
`http://localhost:3000`). In Render, the app uses Render's `RENDER_EXTERNAL_URL` automatically.
Set `SESSION_SECRET` in Render's environment settings; `.env` is ignored by Git and is not
deployed. Render's filesystem is ephemeral by default, so SQLite data such as generated-chord
statistics will not survive a restart or redeploy unless a persistent disk is configured.