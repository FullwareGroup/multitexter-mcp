require("dotenv").config();

const axios = require("axios");

function createApiClient() {
  const baseURL = process.env.SMS_API_URL;
  const apiKey = process.env.SMS_API_KEY;

  if (!baseURL) {
    throw new Error("SMS_API_URL is not set.");
  }

  if (!apiKey) {
    throw new Error("SMS_API_KEY is not set.");
  }

  return axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
}

async function sendSms({
  recipients,
  message,
  senderName,
  countryCode,
  forcednd,
  messageType,
  source,
}) {
  const resolvedSenderName = senderName || process.env.SMS_SENDER_ID;

  if (!resolvedSenderName) {
    throw new Error(
      "SMS_SENDER_ID is not set and no sender_name was provided.",
    );
  }

  const api = createApiClient();
  const payload = {
    recipients,
    message,
    sender_name: resolvedSenderName,
  };

  if (countryCode !== undefined) {
    payload.country_code = countryCode;
  }

  if (forcednd !== undefined) {
    payload.forcednd = forcednd;
  }

  if (messageType !== undefined) {
    payload.message_type = messageType;
  }

  if (source !== undefined) {
    payload.source = source;
  }

  const response = await api.post("/app/sendsms", payload);

  return response.data;
}

module.exports = {
  sendSms,
};
