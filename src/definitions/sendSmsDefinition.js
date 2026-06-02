const z = require("zod/v4");

module.exports = {
  name: "send_sms",
  description: "Send SMS to one or more recipients",
  inputSchema: z.object({
    recipients: z
      .string()
      .min(1)
      .describe(
        "Comma-separated recipient phone numbers in international format",
      ),
    message: z.string().min(1).describe("SMS message body"),
    sender_name: z
      .string()
      .min(1)
      .describe("Sender ID approved by the provider"),
    country_code: z
      .number()
      .int()
      .positive()
      .optional()
      .describe("Optional numeric country code used by provider routing rules"),
    forcednd: z
      .number()
      .int()
      .optional()
      .describe("Optional DND override flag"),
    message_type: z
      .number()
      .int()
      .optional()
      .describe("Optional message type, for example 1 for standard SMS"),
    source: z
      .string()
      .min(1)
      .optional()
      .describe("Optional client source tag, for example web or api"),
  }),
};
