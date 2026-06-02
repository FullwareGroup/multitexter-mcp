function normalizeVersionTag(value) {
  if (!value) {
    return null;
  }

  const raw = String(value).trim().toLowerCase();
  if (!raw) {
    return null;
  }

  if (raw.startsWith("v")) {
    return raw;
  }

  if (/^\d+(\.\d+)*$/.test(raw)) {
    return `v${raw}`;
  }

  return raw;
}

function detectRequestedVersion(options = {}) {
  const candidates = [
    options.api_version,
    options.package_version,
    options.version_context?.detected_api_version,
    options.version_context?.detected_package_version,
  ];

  for (const candidate of candidates) {
    const normalized = normalizeVersionTag(candidate);
    if (normalized) {
      return normalized;
    }
  }

  return "v1";
}

function buildAuthDocSection(versionTag) {
  return {
    id: "login-and-authenticated-requests",
    title: `Login and token usage (${versionTag})`,
    endpoint: {
      method: "POST",
      path: "/app/login",
    },
    auth_requirements: {
      login_endpoint: "No bearer token required.",
      protected_endpoint: "Authorization: Bearer <token> required.",
    },
    payload_fields: {
      required: [
        {
          name: "email",
          type: "string",
          description: "Account email used to authenticate.",
        },
        {
          name: "password",
          type: "string",
          description: "Account password.",
        },
      ],
      optional: [],
    },
    example_request: {
      login: {
        email: "ekponoambrose@gmail.com",
        password: "password",
      },
      verify_token: {
        method: "POST",
        path: "/app/detail",
      },
    },
    example_response: {
      login: {
        token: "<bearer-token>",
        status: 1,
      },
      user_detail: {
        success: {
          fullname: "Ekpono",
          email: "ekponoambrose@gmail.com",
          balance: "0.00",
        },
      },
    },
    code_snippets: {
      curl: 'curl -X POST "$MULTITEXTER_BASE_URL/app/login" -H "Content-Type: application/json" -d \'{"email":"ekponoambrose@gmail.com","password":"password"}\'',
      php: [
        "$payload = [",
        "    'email' => 'ekponoambrose@gmail.com',",
        "    'password' => 'password',",
        "];",
        "$ch = curl_init(rtrim(getenv('MULTITEXTER_BASE_URL'), '/') . '/app/login');",
        "curl_setopt_array($ch, [",
        "    CURLOPT_POST => true,",
        "    CURLOPT_RETURNTRANSFER => true,",
        "    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],",
        "    CURLOPT_POSTFIELDS => json_encode($payload),",
        "]);",
        "$response = curl_exec($ch);",
        "$token = (json_decode($response, true)['token'] ?? null);",
        "curl_close($ch);",
      ].join("\n"),
      python: [
        "import requests",
        "",
        'base_url = "https://api.multitexter.com"',
        'credentials = {"email": "you@example.com", "password": "password"}',
        'login = requests.post(f"{base_url}/app/login", json=credentials, timeout=15)',
        "login.raise_for_status()",
        'token = login.json().get("token")',
        'headers = {"Authorization": f"Bearer {token}"}',
        'profile = requests.post(f"{base_url}/app/detail", headers=headers, timeout=15)',
        "profile.raise_for_status()",
        "print(profile.json())",
      ].join("\n"),
    },
    implementation_notes: {
      otp_flow: [
        "Authenticate once, cache the token securely, and attach it to every OTP send request.",
      ],
      retries: [
        "Retry login only on network/5xx errors with bounded exponential backoff.",
      ],
      validation: [
        "Fail fast when token is missing before attempting protected endpoints.",
      ],
    },
  };
}

function buildSendSmsDocSection(versionTag) {
  return {
    id: "send-sms",
    title: `Send OTP SMS (${versionTag})`,
    endpoint: {
      method: "POST",
      path: "/app/sendsms",
    },
    auth_requirements: {
      bearer_token: "Authorization: Bearer <token> is required.",
    },
    payload_fields: {
      required: [
        {
          name: "message",
          type: "string",
          description:
            "SMS body. For OTP, include a short-lived code and expiry.",
        },
        {
          name: "sender_name",
          type: "string",
          description: "Sender ID approved by the provider.",
        },
        {
          name: "recipients",
          type: "string",
          description: "Comma-separated MSISDN values in international format.",
        },
      ],
      optional: [
        {
          name: "country_code",
          type: "number",
          description: "Numeric country code used by provider routing rules.",
        },
        {
          name: "forcednd",
          type: "number",
          description: "Set to 1 when DND override is enabled by your account.",
        },
        {
          name: "message_type",
          type: "number",
          description: "Set to 1 for standard SMS.",
        },
        {
          name: "source",
          type: "string",
          description: "Client source tag, for example web or api.",
        },
      ],
    },
    example_request: {
      country_code: 234,
      forcednd: 1,
      message: "Your verification code is 932144. It expires in 5 minutes.",
      message_type: 1,
      recipients: "2348169500430",
      sender_name: "MyApp",
      source: "api",
    },
    example_response: {
      status: 1,
      msgid: "msg_63c53d0fcefe3",
      units: 2,
      balance: "4309.00",
      msg: "Message has been sent",
    },
    code_snippets: {
      curl: 'curl -X POST "$MULTITEXTER_BASE_URL/app/sendsms" -H "Authorization: Bearer $MULTITEXTER_API_TOKEN" -H "Content-Type: application/json" -d \'{"country_code":234,"forcednd":1,"message":"Your verification code is 932144. It expires in 5 minutes.","message_type":1,"recipients":"2348169500430","sender_name":"MyApp","source":"api"}\'',
      php: [
        "$token = getenv('MULTITEXTER_API_TOKEN');",
        "$payload = [",
        "    'country_code' => 234,",
        "    'forcednd' => 1,",
        "    'message' => 'Your verification code is 932144. It expires in 5 minutes.',",
        "    'message_type' => 1,",
        "    'recipients' => '2348169500430',",
        "    'sender_name' => 'MyApp',",
        "    'source' => 'api',",
        "];",
        "$ch = curl_init(rtrim(getenv('MULTITEXTER_BASE_URL'), '/') . '/app/sendsms');",
        "curl_setopt_array($ch, [",
        "    CURLOPT_POST => true,",
        "    CURLOPT_RETURNTRANSFER => true,",
        "    CURLOPT_HTTPHEADER => [",
        "        'Authorization: Bearer ' . $token,",
        "        'Content-Type: application/json',",
        "    ],",
        "    CURLOPT_POSTFIELDS => json_encode($payload),",
        "]);",
        "$response = curl_exec($ch);",
        "curl_close($ch);",
      ].join("\n"),
      python: [
        "import os",
        "import requests",
        "",
        "def send_otp_sms(phone_number: str, otp_code: str) -> dict:",
        '    base_url = os.getenv("MULTITEXTER_BASE_URL", "https://api.multitexter.com")',
        '    token = os.environ["MULTITEXTER_API_TOKEN"]',
        "    payload = {",
        '        "country_code": 234,',
        '        "forcednd": 1,',
        '        "message": f"Your verification code is {otp_code}. It expires in 5 minutes.",',
        '        "message_type": 1,',
        '        "recipients": phone_number,',
        '        "sender_name": "MyApp",',
        '        "source": "api",',
        "    }",
        "    headers = {",
        '        "Authorization": f"Bearer {token}",',
        '        "Content-Type": "application/json",',
        "    }",
        '    response = requests.post(f"{base_url}/app/sendsms", json=payload, headers=headers, timeout=15)',
        "    response.raise_for_status()",
        "    return response.json()",
      ].join("\n"),
    },
    implementation_notes: {
      otp_flow: [
        "Generate OTP server-side, persist a hash with short expiry, and never store the raw OTP after send.",
        "Rate-limit by phone number and IP before sending to reduce abuse.",
      ],
      retries: [
        "Retry only on network/5xx failures and keep retries idempotent by storing message attempts.",
        "Do not retry on 4xx validation/auth errors until input or token is corrected.",
      ],
      validation: [
        "Normalize phone numbers to international format before building recipients.",
        "Reject empty message or sender_name values before making API calls.",
      ],
    },
  };
}

const docsCatalog = {
  api_authentication_doc: {
    key: "api_authentication_doc",
    title: "API authentication guide",
    description:
      "Login endpoint details, bearer token usage, and sample authenticated requests.",
    available_versions: ["v1"],
    target_stacks: ["curl", "php", "python"],
    versions: {
      v1: {
        api_version: "v1",
        sections: [buildAuthDocSection("v1")],
      },
    },
  },
  send_sms_doc: {
    key: "send_sms_doc",
    title: "Send SMS guide",
    description:
      "Implementation-oriented SMS guide with required fields, examples, and OTP delivery notes.",
    available_versions: ["v1"],
    target_stacks: ["curl", "php", "python"],
    versions: {
      v1: {
        api_version: "v1",
        sections: [buildSendSmsDocSection("v1")],
      },
    },
  },
};

function listDocs() {
  return Object.values(docsCatalog).map((doc) => ({
    key: doc.key,
    title: doc.title,
    description: doc.description,
    available_versions: doc.available_versions,
    target_stacks: doc.target_stacks,
    sections: doc.versions.v1.sections.map((section) => ({
      id: section.id,
      title: section.title,
      endpoint: section.endpoint,
    })),
  }));
}

function getDoc(docKey, options = {}) {
  const doc = docsCatalog[docKey] || null;
  if (!doc) {
    return null;
  }

  const requestedVersion = detectRequestedVersion(options);
  const resolvedVersion = doc.versions[requestedVersion]
    ? requestedVersion
    : doc.available_versions[0];

  return {
    key: doc.key,
    title: doc.title,
    description: doc.description,
    requested_version: requestedVersion,
    resolved_version: resolvedVersion,
    sections: doc.versions[resolvedVersion].sections,
  };
}

module.exports = {
  docsCatalog,
  listDocs,
  getDoc,
  detectRequestedVersion,
};
