const z = require("zod/v4");

module.exports = {
  name: "list_api_docs",
  description:
    "List the available static API documentation guides exposed by this MCP server.",
  inputSchema: z.object({}),
};
