require("dotenv").config();

const express = require("express");
const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const {
  StdioServerTransport,
} = require("@modelcontextprotocol/sdk/server/stdio.js");
const {
  StreamableHTTPServerTransport,
} = require("@modelcontextprotocol/sdk/server/streamableHttp.js");

const sendSms = require("./tools/sendSms");
const sendSmsDefinition = require("./definitions/sendSmsDefinition");
const listApiDocs = require("./tools/listApiDocs");
const listApiDocsDefinition = require("./definitions/listApiDocsDefinition");
const getApiDoc = require("./tools/getApiDoc");
const getApiDocDefinition = require("./definitions/getApiDocDefinition");

const toolRegistry = [
  {
    definition: sendSmsDefinition,
    handler: sendSms,
  },
  {
    definition: listApiDocsDefinition,
    handler: listApiDocs,
  },
  {
    definition: getApiDocDefinition,
    handler: getApiDoc,
  },
];

function normalizeTokenList(rawValue) {
  if (!rawValue) {
    return [];
  }

  return rawValue
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);
}

function isAuthorizedRequest(req) {
  const configuredTokens = normalizeTokenList(process.env.MCP_AUTH_TOKENS);

  // Keep local development frictionless unless auth is explicitly configured.
  if (configuredTokens.length === 0) {
    return true;
  }

  const header = req.get("authorization") || "";
  const headerToken = header.startsWith("Bearer ")
    ? header.slice("Bearer ".length).trim()
    : null;

  if (!headerToken) {
    return false;
  }

  return configuredTokens.includes(headerToken);
}

function createServer() {
  const server = new McpServer({
    name: "multitexter-mcp",
    version: "1.0.0",
  });

  for (const tool of toolRegistry) {
    server.registerTool(
      tool.definition.name,
      {
        description: tool.definition.description,
        inputSchema: tool.definition.inputSchema,
      },
      tool.handler,
    );
  }

  return server;
}

function createHttpApp() {
  const app = express();
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({
      ok: true,
      service: "multitexter-mcp",
      version: "1.0.0",
    });
  });

  // Handle MCP requests with stateless transport (create new transport per request)
  app.post("/mcp", async (req, res) => {
    if (!isAuthorizedRequest(req)) {
      res.status(401).json({
        error: "Unauthorized",
      });
      return;
    }

    const server = createServer();
    try {
      const transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
      });

      await server.connect(transport);
      await transport.handleRequest(req, res, req.body);

      res.on("close", () => {
        transport.close();
        server.close();
      });
    } catch (error) {
      console.error("Error handling MCP request:", error);
      if (!res.headersSent) {
        res.status(500).json({
          jsonrpc: "2.0",
          error: {
            code: -32603,
            message: "Internal server error",
          },
          id: null,
        });
      }
    }
  });

  return app;
}

async function startHttpServer() {
  const app = createHttpApp();

  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`MCP server listening on http://localhost:${port}/mcp`);
  });
}

async function startStdioServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

async function main(options = {}) {
  if (options.transport === "stdio") {
    await startStdioServer();
    return;
  }

  await startHttpServer();
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
  });
}

module.exports = {
  createServer,
  createHttpApp,
  main,
  startHttpServer,
  startStdioServer,
};
