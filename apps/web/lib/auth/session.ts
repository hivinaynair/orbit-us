import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "./index";

/** Current session or null. Cached per request. */
export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

/** Session, or send the person to sign in. */
export async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/welcome");
  return session;
}
