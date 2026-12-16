import { redirect } from "next/navigation";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { requireAccount } from "@/lib/auth/session";
import { checkInvite, inviterGuestPartner } from "@/lib/invites";
import { isoToDob, time24hToLabel } from "@/lib/onboarding/format";
import { findPlace } from "@/lib/onboarding/place-lookup";
import { APPROX_TIME_OPTIONS } from "@/lib/onboarding/places";
import { ClaimView } from "./claim-view";

function bornLabel(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y ?? 2000, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function PartnerClaimPage({ searchParams }: PageProps<"/join/claim">) {
  const raw = (await searchParams).code;
  const code = typeof raw === "string" ? raw : "";
  const { user } = await requireAccount();
  const res = await checkInvite(code, user.id);
  if (res.status !== "ok") redirect(`/join${code ? `?code=${encodeURIComponent(code)}` : ""}`);
  const guest = await inviterGuestPartner(res.inviterId);
  const window = APPROX_TIME_OPTIONS.find((w) => w.id === guest?.birthTimeWindow);

  return (
    <AuthSplitShell
      heroTitle="Your details, your call"
      heroBody={`${res.inviterName} added you to see your match. Confirm, correct or remove them. Nothing else of yours is shared.`}
      heroChips="lenses"
    >
      <ClaimView
        code={res.code}
        inviterName={res.inviterName}
        details={
          guest
            ? {
                name: guest.nickname,
                born: bornLabel(guest.birthDate),
                dob: isoToDob(guest.birthDate),
                time: guest.birthTime
                  ? time24hToLabel(guest.birthTime)
                  : window && window.id !== "unknown"
                    ? window.label
                    : "Not known",
                place:
                  findPlace(guest.birthPlaceId)?.city ??
                  (guest.birthPlaceLabel.split(",")[0] || "Not given"),
              }
            : null
        }
      />
    </AuthSplitShell>
  );
}
