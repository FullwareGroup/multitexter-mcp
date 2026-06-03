# Multitexter MCP Server

An installable MCP package for Multitexter action tools and implementation-ready API docs.

## What this package supports

- Local stdio transport: `npx multitexter-mcp serve --stdio`
- Remote streamable HTTP transport: `POST /mcp`
- Remote-first Copilot installation with local fallback config generation
- Auth-protected remote endpoint access
- Version-aware docs via `list_api_docs` and `get_api_doc`

## Tools

- `send_sms`: Send SMS to one or more recipients using `recipients`, `message`, `sender_name`, and optional `country_code`, `forcednd`, `message_type`, `source`
- `list_api_docs`: List available implementation guides and supported versions
- `get_api_doc`: Return a version-resolved implementation guide with endpoint, auth, payload fields, examples, and stack snippets

## Requirements

- Node.js 18+

## Environment variables

- `PORT`: HTTP server port (default `3001`)
- `MCP_AUTH_TOKENS`: Optional comma-separated bearer tokens required for remote `/mcp` access
- `MULTITEXTER_MCP_REMOTE_URL`: Hosted MCP URL used as installer default for remote mode
- `MULTITEXTER_BASE_URL`: Multitexter API base URL for docs and examples
- `MULTITEXTER_API_TOKEN`: Bearer token for docs examples and sample integrations
- `SMS_API_URL`: Base URL for SMS send operations
- `SMS_API_KEY`: Bearer token for SMS API calls
- `SMS_SENDER_ID`: Default sender name used when internal callers omit `sender_name`

## Local development

1. Install dependencies:

```bash
npm install
```

2. Copy environment template:

```bash
cp .env.example .env
```

3. Run over HTTP:

```bash
npm run dev
```

4. Run over stdio:

```bash
npm run serve:stdio
```

## Copilot installation modes

The installer now supports remote, local, and hybrid output.

- Default mode is `remote`
- Recommended mode is `both` for remote-first with local fallback

### Remote mode (default)

```bash
npx multitexter-mcp install
# or
npx multitexter-mcp install --mode remote --remote-url https://mcp.example.com/mcp
```

Generates `.mcp.json` with a `url` server entry.

### Using this from a Python project

Use Node as a tooling dependency inside your Python repo.

```bash
# 1) Verify Node + npm
node -v
npm -v

# 2) Move to your Python project root
cd /path/to/your-python-project

# 3) Initialize npm manifest once
npm init -y

# 4) Install this MCP package locally
npm install --save-dev multitexter-mcp

# 5) Generate remote MCP config
npx multitexter-mcp install --mode remote --remote-url https://mcp.example.com/mcp
```

Optional shortcut (no local install):

```bash
npx -y multitexter-mcp install --mode remote --remote-url https://mcp.example.com/mcp
```

This generates `.mcp.json` in your Python project root.

### Local mode

```bash
npx multitexter-mcp install --mode local
```

Generates `.mcp.json` with the local command:

- `npx multitexter-mcp serve --stdio`

### Both mode (recommended hybrid)

```bash
npx multitexter-mcp install --mode both --remote-url https://mcp.example.com/mcp
```

Generates two entries:

- `multitexter` (remote primary)
- `multitexter_local_fallback` (local fallback)

Optional token convenience flag:

```bash
npx multitexter-mcp install --mode both --remote-token your-token
```

### Exact `.mcp.json` examples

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

## Remote deployment target

This repository includes:

- `Dockerfile`
- `render.yaml`
- `.env.remote.example`
- `vercel.json`
- `api/index.js`

Render quick start:

1. Create a new Render Web Service from this repo
2. Use Docker runtime
3. Set secure environment variables for `MCP_AUTH_TOKENS`, `SMS_API_KEY`, and `MULTITEXTER_API_TOKEN`
4. Deploy and confirm `GET /health` returns `200`
5. Use the deployed `/mcp` URL in installer remote mode

Vercel quick start:

1. Push this branch to GitHub
2. In Vercel, import the repository and keep Framework Preset as `Other`
3. Add environment variables: `MCP_AUTH_TOKENS`, `SMS_API_URL`, `SMS_API_KEY`, `SMS_SENDER_ID`, `MULTITEXTER_BASE_URL`, `MULTITEXTER_API_TOKEN`
4. Deploy and confirm `GET /health` returns `200`
5. Use `https://<your-vercel-domain>/mcp` as your remote MCP URL

## Version-aware docs behavior

`get_api_doc` accepts optional version hints:

- `api_version`
- `package_version`
- `version_context`
- `target_stack` (`python`, `php`, `curl`)

The server resolves the best matching guide version and returns:

- endpoint and method
- auth requirements
- required and optional payload fields
- example request and response
- code snippets
- implementation notes for OTP flow, retries, and validation

## End-to-end validation checklist

1. Discover server tools:

- ensure MCP client can list tools from remote or local server

2. Validate docs tools:

- call `list_api_docs`
- call `get_api_doc` with `doc_key: send_sms_doc` and `target_stack: python`

5. Validate implementation path:

- use returned Python snippet to implement OTP SMS send in your app
- verify retries and validation notes are reflected in your integration

## `send_sms` input

The `send_sms` tool expects:

- `recipients`: comma-separated phone numbers in international format
- `message`: SMS body
- `sender_name`: approved sender ID
- `country_code`, `forcednd`, `message_type`, `source`: optional Multitexter routing fields

## Project structure

- `src/server.js`: bootstrap, transport setup, HTTP auth guard
- `src/definitions/`: tool schemas
- `src/tools/`: tool handlers
- `src/services/`: API clients
- `src/data/`: version-aware docs catalog
- `src/cli/`: server and installer CLI

## Scripts

- `npm run dev` - Start HTTP MCP server
- `npm run serve:stdio` - Start stdio MCP server
- `npm run install:mcp` - Generate `.mcp.json` with default remote mode
