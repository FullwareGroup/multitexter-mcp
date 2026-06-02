#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_REMOTE_MCP_URL =
  process.env.MULTITEXTER_MCP_REMOTE_URL || "https://mcp.multitexter.com/mcp";
const DEFAULT_REMOTE_AUTH_PLACEHOLDER =
  "Bearer REPLACE_WITH_YOUR_MCP_AUTH_TOKEN";

function findProjectRoot(startDir) {
  let currentDir = startDir;

  while (true) {
    if (fs.existsSync(path.join(currentDir, "package.json"))) {
      return currentDir;
    }

    const parentDir = path.dirname(currentDir);
    if (parentDir === currentDir) {
      return startDir;
    }

    currentDir = parentDir;
  }
}

function readPackageJson(projectRoot) {
  const packageJsonPath = path.join(projectRoot, "package.json");
  if (!fs.existsSync(packageJsonPath)) {
    return null;
  }

  return JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
}

function readTextFileIfExists(filePath) {
  if (!fs.existsSync(filePath)) {
    return "";
  }

  return fs.readFileSync(filePath, "utf8");
}

function parseRequirementsVersion(requirementsText, packageName) {
  const escapedName = packageName.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
  const versionRegex = new RegExp(
    `^\\s*${escapedName}\\s*(?:==|~=|>=|<=|>|<)\\s*([^\\s#]+)`,
    "im",
  );
  const match = requirementsText.match(versionRegex);
  return match ? match[1] : null;
}

function parsePyProjectVersion(pyProjectText, packageName) {
  const escapedName = packageName.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
  const equalsRegex = new RegExp(`${escapedName}\\s*=\\s*"([^"]+)"`, "i");
  const match = pyProjectText.match(equalsRegex);
  return match ? match[1] : null;
}

function detectVersionContext(projectRoot) {
  const packageJson = readPackageJson(projectRoot);

  const requirementsTxt = readTextFileIfExists(
    path.join(projectRoot, "requirements.txt"),
  );
  const pyProjectToml = readTextFileIfExists(
    path.join(projectRoot, "pyproject.toml"),
  );

  const detectedPackageVersion =
    parseRequirementsVersion(requirementsTxt, "multitexter") ||
    parseRequirementsVersion(requirementsTxt, "multitexter-sdk") ||
    parsePyProjectVersion(pyProjectToml, "multitexter") ||
    parsePyProjectVersion(pyProjectToml, "multitexter-sdk") ||
    (packageJson && packageJson.dependencies
      ? packageJson.dependencies.multitexter ||
        packageJson.dependencies["multitexter-sdk"]
      : null) ||
    null;

  const detectedApiVersion =
    process.env.MULTITEXTER_API_VERSION || process.env.SMS_API_VERSION || "v1";

  return {
    package_manager:
      packageJson && fs.existsSync(path.join(projectRoot, "package-lock.json"))
        ? "npm"
        : "unknown",
    detected_api_version: detectedApiVersion,
    detected_package_version: detectedPackageVersion,
    dependencies: {
      ...(packageJson ? packageJson.dependencies : {}),
      ...(packageJson ? packageJson.devDependencies : {}),
    },
  };
}

function normalizeInstallMode(mode) {
  const resolvedMode = (mode || "remote").toLowerCase();
  if (["remote", "local", "both"].includes(resolvedMode)) {
    return resolvedMode;
  }

  throw new Error(
    `Invalid --mode value: ${mode}. Expected one of: remote, local, both.`,
  );
}

function buildLocalServerConfig(versionContext) {
  return {
    command: "npx",
    args: ["multitexter-mcp", "serve", "--stdio"],
    env: {
      MULTITEXTER_BASE_URL: "https://api.multitexter.com",
      MULTITEXTER_API_TOKEN: "",
    },
    metadata: {
      package: "multitexter-mcp",
      docs: ["api_authentication_doc", "send_sms_doc"],
      mode: "local",
      version_context: versionContext,
    },
  };
}

function buildRemoteServerConfig(versionContext, options = {}) {
  const remoteUrl = options.remoteUrl || DEFAULT_REMOTE_MCP_URL;
  const remoteAuthToken =
    options.remoteAuthToken || DEFAULT_REMOTE_AUTH_PLACEHOLDER;

  return {
    url: remoteUrl,
    headers: {
      Authorization: remoteAuthToken,
    },
    metadata: {
      package: "multitexter-mcp",
      docs: ["api_authentication_doc", "send_sms_doc"],
      mode: "remote",
      version_context: versionContext,
    },
  };
}

function buildMcpConfig(projectRoot, options = {}) {
  const versionContext = detectVersionContext(projectRoot);
  const mode = normalizeInstallMode(options.mode);

  if (mode === "local") {
    return {
      mcpServers: {
        multitexter: buildLocalServerConfig(versionContext),
      },
    };
  }

  if (mode === "remote") {
    return {
      mcpServers: {
        multitexter: buildRemoteServerConfig(versionContext, options),
      },
    };
  }

  return {
    mcpServers: {
      multitexter: buildRemoteServerConfig(versionContext, options),
      multitexter_local_fallback: {
        ...buildLocalServerConfig(versionContext),
        metadata: {
          ...buildLocalServerConfig(versionContext).metadata,
          fallback_for: "multitexter",
          mode: "local-fallback",
          version_context: versionContext,
        },
      },
    },
  };
}

function parseInstallArgs(rawArgs = []) {
  const options = {
    mode: "remote",
    remoteUrl: DEFAULT_REMOTE_MCP_URL,
    remoteAuthToken: DEFAULT_REMOTE_AUTH_PLACEHOLDER,
    targetDir: process.cwd(),
  };

  for (let i = 0; i < rawArgs.length; i += 1) {
    const arg = rawArgs[i];

    if (arg === "--mode" && rawArgs[i + 1]) {
      options.mode = rawArgs[i + 1];
      i += 1;
      continue;
    }

    if (arg.startsWith("--mode=")) {
      options.mode = arg.split("=").slice(1).join("=");
      continue;
    }

    if (arg === "--remote-url" && rawArgs[i + 1]) {
      options.remoteUrl = rawArgs[i + 1];
      i += 1;
      continue;
    }

    if (arg.startsWith("--remote-url=")) {
      options.remoteUrl = arg.split("=").slice(1).join("=");
      continue;
    }

    if (arg === "--remote-token" && rawArgs[i + 1]) {
      options.remoteAuthToken = `Bearer ${rawArgs[i + 1]}`;
      i += 1;
      continue;
    }

    if (arg.startsWith("--remote-token=")) {
      options.remoteAuthToken = `Bearer ${arg.split("=").slice(1).join("=")}`;
      continue;
    }

    if (!arg.startsWith("--")) {
      options.targetDir = path.resolve(arg);
    }
  }

  options.mode = normalizeInstallMode(options.mode);
  return options;
}

function main(rawArgs) {
  const options = parseInstallArgs(rawArgs || process.argv.slice(2));
  const targetDir = options.targetDir;
  const projectRoot = findProjectRoot(targetDir);
  const configPath = path.join(projectRoot, ".mcp.json");
  const config = buildMcpConfig(projectRoot, options);

  fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);

  process.stdout.write(
    [
      `Created ${configPath}`,
      `Selected MCP mode: ${options.mode}`,
      `Remote MCP URL: ${options.remoteUrl}`,
      "If using remote mode, replace Authorization header token in .mcp.json.",
      "If using local mode, set MULTITEXTER_BASE_URL and MULTITEXTER_API_TOKEN in .mcp.json.",
      "Local command remains: npx multitexter-mcp serve --stdio",
    ].join("\n"),
  );
}

if (require.main === module) {
  main();
}

module.exports = {
  main,
  buildMcpConfig,
  parseInstallArgs,
  detectVersionContext,
  findProjectRoot,
};
