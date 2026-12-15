import "server-only";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { db } from "@repo/db";
import * as schema from "@repo/db/schema";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { anonymous, emailOTP, phoneNumber } from "better-auth/plugins";
import { ANON_EMAIL_DOMAIN, deliverEmailOtp, PHONE_EMAIL_DOMAIN } from "./email";
import { moveReadingToAccount } from "./link";
import { deliverOtp, OTP_CHANNEL_HEADER, type OtpChannel } from "./otp";

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

/** Phone sign-in waits on MSG91 + DLT approval; off unless AUTH_PHONE_ENABLED=true. */
export const phoneEnabled = process.env.AUTH_PHONE_ENABLED === "true";

/** Google sign-in shows only when its OAuth client is configured. */
export const googleEnabled = Boolean(googleClientId && googleClientSecret);

/**
 * Better Auth runs inside this Next.js app at /api/auth, so session cookies are
 * first-party on our own domain (works in Firefox, Safari, Zen and Arc).
 */
export const auth = betterAuth({
  appName: "OrbitUs",
  // Preview URLs change every deploy, so resolve the base URL from the request host.
  // Google sign-in still only works on localhost:3000 and orbitus-web.vercel.app (no wildcard redirects).
  baseURL: {
    allowedHosts: ["localhost:*", "orbitus-web.vercel.app", "orbitus-web-*.vercel.app"],
    fallback: process.env.BETTER_AUTH_URL,
  },
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "pg", schema }),
  session: {
    expiresIn: 60 * 60 * 24 * 60, // 60 days
    updateAge: 60 * 60 * 24, // refresh daily
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  account: {
    accountLinking: { enabled: true, trustedProviders: ["google"] },
  },
  socialProviders: googleEnabled
    ? {
        google: {
          clientId: googleClientId as string,
          clientSecret: googleClientSecret as string,
          prompt: "select_account",
        },
      }
    : {},
  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      // A few codes per 10 minutes per IP: matches "wait 10 minutes" on the locked screen.
      "/phone-number/send-otp": { window: 600, max: 5 },
      "/phone-number/verify": { window: 600, max: 10 },
      "/email-otp/send-verification-otp": { window: 600, max: 5 },
      "/sign-in/email-otp": { window: 600, max: 10 },
      // Each birthday form makes one; stops scripted sign-up floods.
      "/sign-in/anonymous": { window: 600, max: 10 },
    },
  },
  advanced: {
    cookiePrefix: "orbitus",
    useSecureCookies: process.env.NODE_ENV === "production",
  },
  plugins: [
    phoneNumber({
      otpLength: 6,
      expiresIn: 5 * 60,
      allowedAttempts: 3,
      phoneNumberValidator: (value) => /^\+91[6-9]\d{9}$/.test(value),
      sendOTP: async ({ phoneNumber: to, code }, ctx) => {
        if (!phoneEnabled) throw new Error("Phone sign-in is turned off.");
        const requested = ctx?.headers?.get(OTP_CHANNEL_HEADER);
        const channel: OtpChannel = requested === "whatsapp" ? "whatsapp" : "sms";
        await deliverOtp(to, code, channel);
      },
      signUpOnVerification: {
        // Better Auth needs an email; phone-first users get a placeholder that never receives mail.
        getTempEmail: (value) => `${value.replace(/^\+/, "")}@${PHONE_EMAIL_DOMAIN}`,
        getTempName: () => "",
      },
    }),
    emailOTP({
      otpLength: 6,
      expiresIn: 5 * 60,
      allowedAttempts: 3,
      storeOTP: "hashed",
      sendVerificationOTP: async ({ email, otp, type }) => {
        if (type !== "sign-in") return; // passwordless only
        await deliverEmailOtp(email, otp);
      },
    }),
    // Reading first: birthday + consent create an anonymous user; signing in later moves
    // the reading onto the real account and deletes the anonymous one.
    anonymous({
      emailDomainName: ANON_EMAIL_DOMAIN,
      generateName: () => "",
      onLinkAccount: ({ anonymousUser, newUser }) =>
        moveReadingToAccount(anonymousUser.user.id, newUser.user.id),
    }),
    nextCookies(), // keep last
  ],
});

export type Session = typeof auth.$Infer.Session;
