# Multitexter MCP Server Guidelines

## Architecture

- This project is a CommonJS MCP server built with the MCP TypeScript SDK.
- Keep `src/server.js` focused on bootstrapping and tool registration.
- Put MCP tool schemas in `src/definitions/`, tool handlers in `src/tools/`, and external API clients in `src/services/`.
- Keep tool handlers thin: shape the arguments, call a service, and return the service response.

## Code Style

- Use `require` and `module.exports`; do not switch the project to ESM unless asked.
- Prefer `async` / `await` with small, direct functions.
- Keep one tool per file and one service wrapper per external integration.

## MCP Tool Conventions

- Use snake_case for MCP tool names.
- Define explicit `inputSchema` objects with required fields listed.
- Keep validation and request shaping close to the tool definition.
- Never hardcode API URLs, keys, or sender IDs; use environment variables.
- When adding or changing SMS configuration, update `.env.example` alongside the code.
- When server behavior or tool contracts change, update `documentation.md` and `README.md` in the same change.

## Build and Run

- Use `npm run dev` to start the server locally.
- `npm test` is currently a placeholder; add focused tests if behavior becomes non-trivial.
