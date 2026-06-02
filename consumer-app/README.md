# Consumer App

A simple example app that connects to the Multitexter MCP server via HTTP.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `MCP_SERVER_URL` (defaults to `http://localhost:3001`)
3. Start the MCP server in another terminal: `cd .. && npm run dev`
4. Run the client: `npm start`

## What it does

- Connects to the MCP server via HTTP
- Lists available tools
- Calls the `send_sms` tool with `recipients`, `sender_name`, and a test message

## How it works

The client uses `StreamableHTTPClientTransport` to connect to the MCP server's HTTP endpoint. The server uses `createMcpExpressApp` to expose the MCP protocol over HTTP.
