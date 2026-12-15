import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage, Section } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Privacy notice · OrbitUs" };

export default function PrivacyPage() {
  return (
    <LegalPage
      current="/privacy"
      title="Privacy notice"
      intro="What we keep, why, where it lives, and how to take it back. Written to follow India’s Digital Personal Data Protection Act, 2023."
    >
      <Section id="what-we-keep" title="What we keep">
        <ul>
          <li>
            <strong>Your name and birth details:</strong> date, and if you add them, time and place
            of birth. We use these only to make your readings and match.
          </li>
          <li>
            <strong>How you sign in:</strong> your email address, or your Google account’s name and
            email if you use Google.
          </li>
          <li>
            <strong>Your partner’s details</strong>, if you add them: first name and birth details,
            used only for your match.
          </li>
          <li>
            <strong>Your choices:</strong> a dated record of each consent you give or withdraw.
          </li>
        </ul>
        <p className="m-0">
          You can start a reading before making an account. That reading sits in a temporary guest
          account until you save it by signing in.
        </p>
      </Section>

      <Section title="Off until you turn it on">
        <p className="m-0">
          Journal entries, sharing anything with your partner, and anonymous usage stats are all off
          by default. Each one asks for your consent first, and you can withdraw it any time in You
          › Privacy.
        </p>
      </Section>

      <Section title="Where it lives">
        <p className="m-0">
          Your data is stored in Singapore, in an encrypted database run by Neon. The app runs on
          Vercel, also in Singapore. Sign-in codes are emailed through Resend. We never sell your
          data and we don’t show ads.
        </p>
      </Section>

      <Section title="Your rights">
        <ul>
          <li>See what we hold about you, and get a copy.</li>
          <li>Correct your details at any time in You › Birth details.</li>
          <li>Withdraw any consent. This stops that use from then on.</li>
          <li>
            Delete your account and everything in it. We erase it within 30 days, apart from what
            the law requires us to keep.
          </li>
          <li>Name someone to act for you if you can’t.</li>
        </ul>
        <p className="m-0">
          Write to <Contact /> for any of these. We reply within 7 days. If you’re not happy with
          our answer, you can complain to the Data Protection Board of India.
        </p>
      </Section>

      <Section title="Adults only">
        <p className="m-0">
          OrbitUs is for people 18 and over. If you tell us you’re younger, we don’t make an account
          and we don’t keep your details.
        </p>
      </Section>

      <Section title="Apps">
        <p className="m-0">
          iPhone and Android apps are coming soon. This notice will cover them too.
        </p>
      </Section>

      <p className="m-0 type-meta text-muted-foreground">
        See also our{" "}
        <Link href="/terms" className="text-primary underline underline-offset-3">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/help" className="text-primary underline underline-offset-3">
          Help
        </Link>
        .
      </p>
    </LegalPage>
  );
}
