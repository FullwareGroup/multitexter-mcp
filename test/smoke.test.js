const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const axios = require("axios");

const { buildMcpConfig, detectVersionContext } = require("../src/cli/install");
const { getDoc, listDocs } = require("../src/data/docsCatalog");
const { sendSms } = require("../src/services/smsApi");

function makeTempProject(files = {}) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "multitexter-mcp-"));

  for (const [relativePath, content] of Object.entries(files)) {
    const absolutePath = path.join(tempDir, relativePath);
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
    fs.writeFileSync(absolutePath, content);
  }

  return tempDir;
}

test("detectVersionContext reads project metadata", () => {
  const projectRoot = makeTempProject({
    "package.json": JSON.stringify(
      {
        dependencies: {
          multitexter: "1.2.3",
        },
        devDependencies: {
          nodemon: "3.1.14",
        },
      },
      null,
      2,
    ),
    "requirements.txt": "multitexter-sdk==9.8.7\n",
  });

  const versionContext = detectVersionContext(projectRoot);

  assert.equal(versionContext.package_manager, "unknown");
  assert.equal(versionContext.detected_api_version, "v1");
  assert.equal(versionContext.detected_package_version, "9.8.7");
  assert.equal(versionContext.dependencies.multitexter, "1.2.3");
  assert.equal(versionContext.dependencies.nodemon, "3.1.14");
});

test("buildMcpConfig produces remote and local entries", () => {
  const projectRoot = makeTempProject({
    "package.json": JSON.stringify({}, null, 2),
  });

  const remoteConfig = buildMcpConfig(projectRoot, {
    mode: "remote",
    remoteUrl: "https://example.com/mcp",
    remoteAuthToken: "Bearer token-123",
  });

  assert.equal(
    remoteConfig.mcpServers.multitexter.url,
    "https://example.com/mcp",
  );
  assert.equal(
    remoteConfig.mcpServers.multitexter.headers.Authorization,
    "Bearer token-123",
  );

  const localConfig = buildMcpConfig(projectRoot, { mode: "local" });
  assert.equal(localConfig.mcpServers.multitexter.command, "npx");
  assert.deepEqual(localConfig.mcpServers.multitexter.args, [
    "multitexter-mcp",
    "serve",
    "--stdio",
  ]);
});

test("docs catalog matches the SMS contract", () => {
  const docs = listDocs();
  const smsDoc = getDoc("send_sms_doc");

  assert.ok(docs.some((doc) => doc.key === "send_sms_doc"));
  assert.equal(smsDoc.sections[0].endpoint.path, "/app/sendsms");

  const payloadFields = smsDoc.sections[0].payload_fields.required.map(
    (field) => field.name,
  );

  assert.deepEqual(payloadFields, ["message", "sender_name", "recipients"]);
});

test("sendSms posts the documented payload", async () => {
  const originalCreate = axios.create;
  const capturedRequests = [];

  process.env.SMS_API_URL = "https://api.example.com";
  process.env.SMS_API_KEY = "secret-token";
  process.env.SMS_SENDER_ID = "FallbackName";

  axios.create = () => ({
    post: async (url, payload) => {
      capturedRequests.push({ url, payload });
      return { data: { status: 1 } };
    },
  });

  try {
    const result = await sendSms({
      recipients: "2348169500430",
      message: "Hello world",
      senderName: "MyApp",
      countryCode: 234,
      forcednd: 1,
      messageType: 1,
      source: "api",
    });

    assert.deepEqual(result, { status: 1 });
    assert.deepEqual(capturedRequests, [
      {
        url: "/app/sendsms",
        payload: {
          recipients: "2348169500430",
          message: "Hello world",
          sender_name: "MyApp",
          country_code: 234,
          forcednd: 1,
          message_type: 1,
          source: "api",
        },
      },
    ]);
  } finally {
    axios.create = originalCreate;
    delete process.env.SMS_API_URL;
    delete process.env.SMS_API_KEY;
    delete process.env.SMS_SENDER_ID;
  }
});
