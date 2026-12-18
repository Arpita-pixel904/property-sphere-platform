export function sendNotification({ channel, recipient, subject, message }) {
  const allowedChannels = ["email", "sms", "whatsapp"];
  if (!allowedChannels.includes(channel)) {
    throw new Error(`Unsupported notification channel: ${channel}`);
  }
  if (!recipient || !message) {
    throw new Error("recipient and message are required");
  }
  return {
    notificationId: `NTF-${Date.now().toString().slice(-6)}`,
    channel,
    recipient,
    subject: subject || "PropertySphere Alert",
    status: "SENT",
    sentAt: new Date().toISOString(),
  };
}