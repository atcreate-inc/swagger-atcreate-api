# AtCreate API Documentation

[Swagger UI (Live)](https://atcreate-inc.github.io/swagger-atcreate-api/)

## API Servers

| Server | URL | Description |
|--------|-----|-------------|
| Legacy API | `https://atcreate-api.azurewebsites.net/api/` | Original Azure Functions API |
| Express API | `https://ioag-prod-api.azurewebsites.net/api/` | Newer Express-based API (ioag-prod) |

## Local Development

Run the Swagger UI locally to test endpoints:

```bash
# Option 1: Python
python3 -m http.server 8080

# Option 2: Node.js
npx serve . -l 8080
```

Then open [http://localhost:8080](http://localhost:8080).

When running locally, the server dropdown will automatically include localhost options for testing against local API instances:
- `http://localhost:3000/api/` (Express API)
- `http://localhost:7071/api/` (Azure Functions)

These localhost options do not appear on the deployed GitHub Pages site.

## Editing the API Docs

All API documentation is in `swagger.yaml` (OpenAPI 3.0). After editing, validate with:

```bash
npx @apidevtools/swagger-cli validate swagger.yaml
```

## Swagger UI Updates

The Swagger UI distribution (`dist/`) is automatically updated via GitHub Actions (daily check at 10:00 UTC). See `.github/workflows/update-swagger.yml`.
