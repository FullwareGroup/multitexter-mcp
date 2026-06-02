const { sendSms: sendSmsMessage } = require("../services/smsApi");

async function sendSmsTool(args) {
  const response = await sendSmsMessage({
    recipients: args.recipients,
    message: args.message,
    senderName: args.sender_name,
    countryCode: args.country_code,
    forcednd: args.forcednd,
    messageType: args.message_type,
    source: args.source,
  });

  const text =
    typeof response === "string" ? response : JSON.stringify(response, null, 2);

  return {
    content: [
      {
        type: "text",
        text,
      },
    ],
  };
}

module.exports = sendSmsTool;
