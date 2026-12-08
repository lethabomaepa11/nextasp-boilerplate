# NextASP Boilerplate

A modern, type-safe full-stack boilerplate featuring **Next.js** for the frontend and **ASP.NET Core** for the backend, integrated in a **pnpm monorepo**.

## 🚀 Key Features

- **Monorepo Architecture**: Managed with `pnpm` and `Turborepo` for efficient local development and builds.
- **ASP.NET Core Backend**: Robust, high-performance API with built-in Swagger/OpenAPI documentation.
- **Next.js Frontend**: Modern App Router, React 19, and Ant Design for rapid UI development.
- **Type-safe SDK**: Automatically generated API client using `Orval`, ensuring frontend-backend type synchronization.
- **Responsive Design**: Pre-configured with `antd` and `antd-style`.

## 📂 Project Structure

- `apps/backend`: ASP.NET Core Web API.
- `apps/web`: Next.js web application.
- `packages/sdk`: Generated API client and shared utilities.

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [pnpm](https://pnpm.io/) (v10.33.2)
- [.NET SDK](https://dotnet.microsoft.com/download) (v10.0)

### Installation

```bash
pnpm install --frozen-lockfile
```

### Development

Copy `apps/web/env.example` to `apps/web/.env.local` before starting. The example matches the backend’s default HTTP launch profile and the Orval Swagger URL.

Run both the backend and frontend simultaneously:

```bash
pnpm dev
```

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Swagger UI**: [http://localhost:5000/swagger](http://localhost:5000/swagger)

### 🔄 Synchronizing the SDK

When you make changes to the backend API controllers or models, you need to update the frontend SDK.

1. Ensure the backend is running (to serve `swagger.json`).
2. Run the generation script:

```bash
pnpm sdk:generate
```

This command uses `Orval` to read the Swagger definition and regenerate the TypeScript client in `packages/sdk/generated`.

## 🧪 Testing

```bash
# Frontend
pnpm --filter web lint
```

## 📜 License

ISC

### Template smoke test

From the repository root, build the .NET API and Next.js app, then run the real browser journey. In a POSIX shell:

```bash
pnpm install --frozen-lockfile
dotnet build apps/backend/backend.csproj -c Release
NEXT_PUBLIC_API_URL=http://127.0.0.1:47115 pnpm --filter web build
pnpm exec playwright install chromium
pnpm exec playwright test
```

For PowerShell, set `$env:NEXT_PUBLIC_API_URL='http://127.0.0.1:47115'` before building. Ports 47115 and 47116 must be free. The test starts and stops both local servers, clicks **Fetch Weather Forecast**, and checks the returned rows on the page. To reuse an installed Chromium browser, set `SMOKE_CHROMIUM_PATH` to its executable path.

### Single-host public demo

This optional image serves the Next.js demo and its ASP.NET forecast API from the same origin on port 8080. It requires no database, account, API key, or real customer data. The app returns generated weather examples; Swagger is not exposed in this mode.

```bash
docker build -f Dockerfile.demo -t nextasp-demo .
docker run --rm -p 127.0.0.1:8080:8080 nextasp-demo
```

Open http://127.0.0.1:8080 and click **Fetch Weather Forecast**. The health path is `/healthz`. A hosted demo needs a GitHub-connected Docker web service with `Dockerfile.demo` and port 8080, configured to terminate/redirect HTTPS at the host ingress. The template's normal two-process development setup, with Next.js rewrites and Swagger, is unchanged.
