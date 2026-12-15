import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage, Section } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Terms · OrbitUs" };

export default function TermsPage() {
  return (
    <LegalPage
      current="/terms"
      title="Terms"
      intro="The short version: use OrbitUs kindly, for yourself and people who said yes, and treat readings as reflection, not instructions."
    >
      <Section title="Who can use OrbitUs">
        <p className="m-0">
          You need to be 18 or over and give true details about yourself. One account per person.
          Keep your email or Google account secure, since that is how you sign in.
        </p>
      </Section>

      <Section title="What readings are">
        <p className="m-0">
          Readings and matches come from Vedic astrology, calculated from the birth details you
          give. They are for reflection and conversation. They are not medical, legal, financial or
          psychological advice, and they don’t predict what will happen. Please don’t make important
          decisions on a reading alone.
        </p>
        <p className="m-0">
          If you or someone you know is in danger or crisis, contact local emergency services or a
          helpline straight away.
        </p>
      </Section>

      <Section title="Your partner’s details">
        <p className="m-0">
          Only add someone’s birth details if you’re their partner and they’re fine with it. Never
          use OrbitUs to track, pressure or embarrass anyone.
        </p>
      </Section>

      <Section title="Your content">
        <p className="m-0">
          What you write stays yours. You let us store and process it only to run OrbitUs for you.
          How we handle it is in our <Link href="/privacy">Privacy notice</Link>.
        </p>
      </Section>

      <Section title="Fair use">
        <ul>
          <li>No scraping, reselling, or automated access.</li>
          <li>No trying to break, overload or get around the app’s security.</li>
          <li>No harassment, hate or illegal content.</li>
        </ul>
        <p className="m-0">We may suspend accounts that break these rules.</p>
      </Section>

      <Section title="Changes and ending">
        <p className="m-0">
          You can stop using OrbitUs and delete your account at any time. If we change these terms
          in a way that matters, we’ll tell you in the app first. OrbitUs is offered as it is, and
          we’re not liable for decisions made on a reading. These terms follow the laws of India.
        </p>
      </Section>

      <Section title="Contact">
        <p className="m-0">
          Questions or complaints: <Contact />.
        </p>
      </Section>
    </LegalPage>
  );
}
