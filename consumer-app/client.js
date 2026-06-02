require("dotenv").config();

const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const {
  StreamableHTTPClientTransport,
} = require("@modelcontextprotocol/sdk/client/streamableHttp.js");

const MCP_SERVER_URL =
  process.env.MCP_SERVER_URL || "http://localhost:3001/mcp";

async function main() {
  console.log(`Connecting to MCP server at ${MCP_SERVER_URL}...`);

  const client = new Client({
    name: "consumer-app",
    version: "1.0.0",
  });

  // Create transport with URL object as first parameter
  const transport = new StreamableHTTPClientTransport(new URL(MCP_SERVER_URL));

  try {
    await client.connect(transport);
    console.log("✓ Connected to MCP server");

    // List available tools
    console.log("\nListing available tools...");
    const tools = await client.listTools();
    console.log(
      "Available tools:",
      tools.tools.map((t) => t.name),
    );

    // Call the send_sms tool
    console.log("\nCalling send_sms tool...");
    const result = await client.callTool("send_sms", {
      recipients: "+1234567890",
      message: "Hello from consumer-app!",
      sender_name: "End2EndPay",
      country_code: 1,
      message_type: 1,
      source: "consumer-app",
    });

    console.log("Tool response:");
    console.log(result);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  } finally {
    await client.close();
  }
}

main();
