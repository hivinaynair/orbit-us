import "server-only";

/** Placeholder domain for phone-first accounts; never receives mail. */
export const PHONE_EMAIL_DOMAIN = "phone.orbitus.invalid";
/** Placeholder domain for anonymous (not yet saved) readings. */
export const ANON_EMAIL_DOMAIN = "anon.orbitus.invalid";

/**
 * Send a sign-in code by email through Resend.
 * Without RESEND_API_KEY (local dev) the code is printed to the server console.
 */
export async function deliverEmailOtp(email: string, code: string) {
  const lower = email.toLowerCase();
  if (lower.endsWith(`@${PHONE_EMAIL_DOMAIN}`) || lower.endsWith(`@${ANON_EMAIL_DOMAIN}`)) {
    throw new Error("Cannot send codes to a placeholder address.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY is not set; cannot send sign-in codes.");
    }
    console.info(`[otp] email code for ${email}: ${code}`);
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "OrbitUs <hello@orbitus.app>",
      to: [email],
      subject: `${code} is your OrbitUs code`,
      text: `Your OrbitUs sign-in code is ${code}. It works for 5 minutes.\n\nIf you didn’t ask for it, you can ignore this email.`,
      html: `<div style="font-family:system-ui,sans-serif;color:#1f1b16;max-width:420px"><p>Your OrbitUs sign-in code:</p><p style="font-size:32px;font-weight:600;letter-spacing:6px;margin:16px 0">${code}</p><p style="color:#6b6258">It works for 5 minutes. If you didn’t ask for it, you can ignore this email.</p></div>`,
    }),
  });

  if (!response.ok) {
    const detail = await response
      .json()
      .then((body: { message?: string }) => body.message ?? "")
      .catch(() => "");
    throw new Error(`Resend email send failed with ${response.status} ${detail}`.trim());
  }
}
