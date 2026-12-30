import "server-only";

/** Placeholder domain for phone-first accounts; never receives mail. */
export const PHONE_EMAIL_DOMAIN = "phone.orbitus.invalid";
/** Placeholder domain for anonymous (not yet saved) readings. */
export const ANON_EMAIL_DOMAIN = "anon.orbitus.invalid";

/** False for placeholder addresses (phone-first or unsaved accounts). */
export function canEmail(email: string): boolean {
  const lower = email.toLowerCase();
  return !lower.endsWith(`@${PHONE_EMAIL_DOMAIN}`) && !lower.endsWith(`@${ANON_EMAIL_DOMAIN}`);
}

/** Whether this deploy can send mail at all. */
export const emailEnabled = Boolean(process.env.RESEND_API_KEY);

/**
 * Send a sign-in code by email through Resend.
 * Without RESEND_API_KEY (local dev) the code is printed to the server console.
 */
export async function deliverEmailOtp(email: string, code: string) {
  if (!canEmail(email)) {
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

  await sendEmail({
    to: email,
    subject: `${code} is your OrbitUs code`,
    text: `Your OrbitUs sign-in code is ${code}. It works for 5 minutes.\n\nIf you didn’t ask for it, you can ignore this email.`,
    html: `<div style="font-family:system-ui,sans-serif;color:#1f1b16;max-width:420px"><p>Your OrbitUs sign-in code:</p><p style="font-size:32px;font-weight:600;letter-spacing:6px;margin:16px 0">${code}</p><p style="color:#6b6258">It works for 5 minutes. If you didn’t ask for it, you can ignore this email.</p></div>`,
  });
}

/** One plain email through Resend, now or at `sendAt`. */
export async function sendEmail(mail: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  sendAt?: Date;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "OrbitUs <hello@orbitus.app>",
      to: [mail.to],
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      scheduled_at: mail.sendAt?.toISOString(),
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
