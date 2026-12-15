"use client";

import { anonymousClient, emailOTPClient, phoneNumberClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

/** Same-origin client: talks to /api/auth on this app. */
export const authClient = createAuthClient({
  plugins: [phoneNumberClient(), emailOTPClient(), anonymousClient()],
});
