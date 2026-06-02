#!/usr/bin/env node

const { main: startServer } = require("../server");
const { main: installConfig } = require("./install");

async function main() {
  const command = process.argv[2] || "serve";
  const commandArgs = process.argv.slice(3);

  if (command === "install") {
    installConfig(commandArgs);
    return;
  }

  if (command === "serve") {
    const useStdio = process.argv.includes("--stdio");
    await startServer({ transport: useStdio ? "stdio" : "http" });
    return;
  }

  process.stderr.write(
    "Unknown command. Use 'serve [--stdio]' or 'install [targetDir] [--mode remote|local|both] [--remote-url URL] [--remote-token TOKEN]'.\n",
  );
  process.exit(1);
}

if (require.main === module) {
  main().catch((error) => {
    console.error("CLI error:", error);
    process.exit(1);
  });
}

module.exports = { main };
