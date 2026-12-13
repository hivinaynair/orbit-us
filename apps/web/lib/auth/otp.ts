import "server-only";

export type OtpChannel = "sms" | "whatsapp";

export { OTP_CHANNEL_HEADER } from "./constants";

/**
 * Deliver a sign-in code. MSG91 sends SMS and WhatsApp in India.
 * Without MSG91 keys (local dev) the code is printed to the server console.
 */
export async function deliverOtp(phoneNumber: string, code: string, channel: OtpChannel) {
  const authKey = process.env.MSG91_AUTH_KEY;
  if (!authKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("MSG91_AUTH_KEY is not set; cannot send sign-in codes.");
    }
    console.info(`[otp] ${channel} code for ${phoneNumber}: ${code}`);
    return;
  }

  const mobile = phoneNumber.replace(/^\+/, "");
  const response =
    channel === "whatsapp"
      ? await fetch("https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/", {
          method: "POST",
          headers: { authkey: authKey, "content-type": "application/json" },
          body: JSON.stringify({
            integrated_number: process.env.MSG91_WHATSAPP_NUMBER,
            content_type: "template",
            payload: {
              messaging_product: "whatsapp",
              type: "template",
              template: {
                name: process.env.MSG91_WHATSAPP_TEMPLATE,
                language: { code: "en", policy: "deterministic" },
                to_and_components: [
                  { to: [mobile], components: { body_1: { type: "text", value: code } } },
                ],
              },
            },
          }),
        })
      : await fetch("https://control.msg91.com/api/v5/flow", {
          method: "POST",
          headers: { authkey: authKey, "content-type": "application/json" },
          body: JSON.stringify({
            template_id: process.env.MSG91_SMS_TEMPLATE_ID,
            recipients: [{ mobiles: mobile, otp: code }],
          }),
        });

  if (!response.ok) {
    throw new Error(`MSG91 ${channel} send failed with ${response.status}`);
  }
}
