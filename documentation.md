# Multitexter MCP Server Documentation

This document is the technical reference for the Multitexter MCP server. Update it whenever transport behavior, tools, env variables, installer output, or deployment instructions change.

## Overview

The server is a CommonJS MCP server built with the MCP TypeScript SDK. It supports two transports in one package:

- stdio via `npx multitexter-mcp serve --stdio`
- streamable HTTP via `POST /mcp`

Hybrid distribution is implemented as remote-first with local fallback at install-config generation time.

## Runtime flow

1. `src/server.js` loads environment variables with `dotenv`.
2. A `McpServer` instance is created and tool definitions are registered.
3. The server runs with either `StdioServerTransport` or `StreamableHTTPServerTransport`.
4. In HTTP mode:

- `GET /health` returns service status.
- `POST /mcp` is guarded by token auth when `MCP_AUTH_TOKENS` is set.

## HTTP auth behavior

- Env variable: `MCP_AUTH_TOKENS`
- Value format: comma-separated bearer token values
- Request requirement: `Authorization: Bearer <token>`
- If `MCP_AUTH_TOKENS` is empty, auth is bypassed for local development.

## Tool contract

### `send_sms`

Defined in `src/definitions/sendSmsDefinition.js`.

Input fields:

- `recipients`: required comma-separated list of phone numbers
- `message`: required SMS body
- `sender_name`: required sender override
- `country_code`: optional routing country code
- `forcednd`: optional DND override flag
- `message_type`: optional message type
- `source`: optional client source tag

Behavior:

- Calls `POST /app/sendsms` via `src/services/smsApi.js`
- Falls back to `SMS_SENDER_ID` when `sender_name` is absent for internal callers

### `list_api_docs`

Defined in `src/definitions/listApiDocsDefinition.js`.

Behavior:

- Returns available docs with section summaries
- Includes supported versions and target stacks metadata

### `get_api_doc`

Defined in `src/definitions/getApiDocDefinition.js`.

Input fields:

- `doc_key`: required
- `api_version`: optional
- `package_version`: optional
- `version_context`: optional object
- `target_stack`: optional enum (`python`, `php`, `curl`)

Behavior:

- Resolves requested version from explicit hints or context
- Falls back to `v1` when a requested version is unavailable
- Returns implementation-focused sections including:
- endpoint and method
- auth requirements
- required and optional payload fields
- example request and response
- stack snippets
- OTP/retry/validation notes

## Version-aware docs resolution

Implementation lives in `src/data/docsCatalog.js`.

Resolution order:

1. `api_version`
2. `package_version`
3. `version_context.detected_api_version`
4. `version_context.detected_package_version`
5. fallback to `v1`

## Installer behavior

CLI entrypoint: `src/cli/install.js`

Supported modes:

- `remote` (default)
- `local`
- `both`

Flags:

- `--mode remote|local|both`
- `--remote-url <url>`
- `--remote-token <token>`
- optional target directory positional argument

Generated `.mcp.json` behavior:

- `remote`: one hosted URL entry
- `local`: one local npx stdio entry
- `both`: remote primary plus `multitexter_local_fallback` local entry

Installer also writes `version_context` metadata from project inspection:

- Node dependencies (`package.json`)
- Python dependency hints (`requirements.txt`, `pyproject.toml`)
- detected API/package version values

### Installing in a Python workspace

Treat Node as a tooling dependency in the Python repository.

```bash
# Verify toolchain
node -v
npm -v

# Enter Python project
cd /path/to/your-python-project

# Initialize npm metadata once
npm init -y

# Install MCP package in the Python project
npm install --save-dev multitexter-mcp

# Generate remote MCP config
npx multitexter-mcp install --mode remote --remote-url https://mcp.example.com/mcp
```

Optional one-off execution without local install:

```bash
npx -y multitexter-mcp install --mode remote --remote-url https://mcp.example.com/mcp
```

### Exact `.mcp.json` values

Remote only:

```json
{
  "mcpServers": {
    "multitexter": {
      "url": "https://mcp.example.com/mcp",
      "headers": {
        "Authorization": "Bearer REPLACE_WITH_YOUR_MCP_AUTH_TOKEN"
      }
    }
  }
}
```

Remote primary with local fallback:

```json
{
  "mcpServers": {
    "multitexter": {
      "url": "https://mcp.example.com/mcp",
      "headers": {
        "Authorization": "Bearer REPLACE_WITH_YOUR_MCP_AUTH_TOKEN"
      }
    },
    "multitexter_local_fallback": {
      "command": "npx",
      "args": ["multitexter-mcp", "serve", "--stdio"],
      "env": {
        "MULTITEXTER_BASE_URL": "https://api.multitexter.com",
        "MULTITEXTER_API_TOKEN": ""
      }
    }
  }
}
```

## Configuration

Defined in `.env.example` and `.env.remote.example`.

- `PORT`
- `MCP_SERVER_URL`
- `MCP_AUTH_TOKENS`
- `MULTITEXTER_MCP_REMOTE_URL`
- `MULTITEXTER_BASE_URL`
- `MULTITEXTER_API_TOKEN`
- `SMS_API_URL`
- `SMS_API_KEY`
- `SMS_SENDER_ID`

## Deployment target

Included deployment assets:

- `Dockerfile`
- `.dockerignore`
- `render.yaml`
- `.env.remote.example`

This provides a stable remote hosting baseline and aligns with remote-first MCP config generation.

## End-to-end Copilot validation path

1. Ensure Copilot can discover server tools from configured `.mcp.json`
2. Call `list_api_docs`
3. Call `get_api_doc` for `send_sms_doc` with `target_stack: python`
4. Verify returned snippet and implementation notes are sufficient to build OTP SMS sending flow

## Source layout

- `src/server.js`: bootstrap, transport wiring, auth guard
- `src/definitions/`: tool schemas
- `src/tools/`: handlers
- `src/services/`: API integrations
- `src/data/`: docs catalog and version resolver
- `src/cli/`: serve/install commands
