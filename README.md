# MarkovChord

A web app for generating and exploring chord progressions with a Markov-chain engine.

## Preview

![MarkovChord interface](preview.png)

## Engine

The chord-generation engine is written in C++ and exposed to Node.js through a native addon. It uses the first 5,000 lines of Chordonomicon chord progressions to generate probable next chords and custom progressions.

## Features

### Generator

- Enter a starting chord progression.
- Choose how many chords to generate.
- Remove the last generated chord.
- Clear the current progression.
- Play a generated progression in the browser.
- Hover over a chord progression to see the Markov probabilities.

### Stats

- View API usage over the past week.
- View the most commonly generated chords.

### Docs

- Learn how to use the public chord API.
- Explore the chord progressions used by the data set.

## Project Structure

```text
chord_api/
├── cpp/                    # C++ chord-generation implementation and native addon binding
├── src/
│   ├── app.ts              # Express app configuration and routes
│   ├── server.ts           # HTTP server entry point
│   ├── config.ts           # Environment and application configuration
│   ├── controllers/        # API request handlers
│   ├── database/           # SQLite connection, schema, and repositories
│   ├── middleware/         # CORS and rate-limiting middleware
│   ├── native/             # Native addon binary and TypeScript declarations
│   ├── routes/             # Express route definitions
│   └── services/           # Chord-generation business logic
├── public/
│   ├── assets/             # Static media assets
│   ├── css/                # Stylesheets and color guidance
│   └── js/                 # Browser-side JavaScript
├── views/                  # EJS templates
├── tests/                  # Vitest, API, and manual test files
├── build/                  # Generated native addon build artifacts
├── scripts/                # Build and deployment helper scripts
├── binding.gyp             # node-gyp native addon configuration
├── package.json            # npm scripts and dependencies
├── render.yaml             # Render deployment configuration
└── tsconfig.json           # TypeScript compiler configuration
```

## Tech Stack

| Area | Technology | Purpose |
| --- | --- | --- |
| Runtime | Node.js | Runs the HTTP server and application logic |
| Language | TypeScript | Implements the Express API, data layer, and services |
| Web framework | Express 5 | Provides routing and middleware |
| Templates | EJS | Renders server-side HTML pages |
| Native engine | C++ and `node-addon-api` | Implements chord generation and exposes it to Node.js |
| Native build | node-gyp | Compiles the C++ addon on each platform |
| Database | SQLite via `node:sqlite` | Stores and retrieves chord statistics |
| Frontend | HTML, CSS, and browser JavaScript | Provides the web interface and client interactions |
| Charts | Chart.js | Visualizes generated-chord statistics |
| Testing | Vitest | Runs the TypeScript test suite |
| API testing | Python `requests` | Provides additional API integration checks |
| Deployment | Render | Hosts the Node.js web service |

## Packages and Tools

### Runtime npm packages

| Package | Declared version | Purpose |
| --- | --- | --- |
| `cors` | `^2.8.6` | Configure cross-origin API access |
| `dotenv` | `^18.0.10` | Load environment variables from `.env` |
| `ejs` | `^7.0.2` | Render server-side HTML templates |
| `express` | `^5.3.0` | HTTP server and routing |
| `express-rate-limit` | `^8.7.6` | Rate-limit API requests |
| `express-session` | `^1.19.0` | Maintain user sessions |
| `node-addon-api` | `^8.9.2` | Node.js bindings for the C++ native addon |

### Development and test npm packages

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

### Other dependencies and built-in technologies

- **Chart.js** - loaded from jsDelivr in the EJS pages for charts; it is not an npm dependency.
- **Python `requests`** - used by the API test scripts; it is not declared in a Python dependency file.
- **C++ Standard Library** - data structures, file handling, sorting, and random distributions.
- **Node.js built-ins** - `node:sqlite`, `node:fs`, `node:path`, `node:url`, and `node:module`.

## Render deployment

The included `render.yaml` configures a Node.js web service. When creating the Render service,
use the Blueprint workflow so Render picks up this configuration. The build runs
`npm ci --include=dev` followed by `npm run build:native`; the native addon is compiled for
Render's Linux environment at `build/Release/addon.node`, which the app loads directly.

The `build:native` script uses `node-gyp`, so the host must have its platform's C++ build tools
available. GitHub Actions builds and tests the addon on Linux, macOS, and Windows. Render
deploys after CI checks pass.

For local development, set `url` in `.env` to the website origin (for example,
`http://localhost:3000`). In Render, the app uses Render's `RENDER_EXTERNAL_URL` automatically.
Set `SESSION_SECRET` in Render's environment settings; `.env` is ignored by Git and is not
deployed. Render's filesystem is ephemeral by default, so SQLite data such as generated-chord
statistics will not survive a restart or redeploy unless a persistent disk is configured.