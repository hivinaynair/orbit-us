import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage, Section } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Help · OrbitUs" };

export default function HelpPage() {
  return (
    <LegalPage current="/help" title="Help" intro="Quick answers to what people ask most.">
      <Section title="My sign-in code didn’t arrive">
        <p className="m-0">
          Codes usually arrive within a minute. Check spam or promotions, and that the email address
          is spelled right. You can ask for a new code after 30 seconds. Each code works for 5
          minutes. After a few wrong tries we pause sign-in for 10 minutes to keep your account
          safe.
        </p>
      </Section>

      <Section title="I don’t know my birth time">
        <p className="m-0">
          That’s fine. Your date alone gives your Moon sign. Pick a rough window like “Morning” and
          we show the nakshatras that window allows. Add the exact time later in You › Birth details
          for a sharper reading and your Lagna.
        </p>
      </Section>

      <Section title="Why does my reading differ from another app?">
        <p className="m-0">
          We use the sidereal zodiac with the Lahiri ayanamsa, the most common choice in India.
          Western apps use a different zodiac, so signs can shift by one. A wrong time zone or birth
          time also changes results. For older births in Mumbai or Kolkata, the city kept its own
          local time, and we’ll point that out when it applies.
        </p>
      </Section>

      <Section title="Can I change my birth details?">
        <p className="m-0">Yes. Go to You › Birth details. Your readings update straight away.</p>
      </Section>

      <Section title="My partner sent me an invite">
        <p className="m-0">
          Open the link they sent, or choose “I have an invite” on the{" "}
          <Link href="/welcome">sign-in page</Link>. Nothing is shared between you until you both
          turn it on.
        </p>
      </Section>

      <Section title="How do I delete my account?">
        <p className="m-0">
          Write to <Contact /> from the email you sign in with, and we’ll erase your account and
          data within 30 days. See the <Link href="/privacy">Privacy notice</Link> for details.
        </p>
      </Section>

      <Section title="Where do the place names come from?">
        <p className="m-0">
          Towns and cities come from{" "}
          <a href="https://www.geonames.org/" rel="noopener noreferrer">
            GeoNames
          </a>
          , used under the{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer">
            CC BY 4.0
          </a>{" "}
          licence. If your town isn’t listed, pick the nearest one.
        </p>
      </Section>

      <Section title="Something else">
        <p className="m-0">
          Write to <Contact />. We reply within 2 working days.
        </p>
      </Section>
    </LegalPage>
  );
}
