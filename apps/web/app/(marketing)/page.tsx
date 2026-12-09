import Link from "next/link";

export default function LandingPage() {
  return (
    <main style={{ padding: 32, display: "grid", gap: 16 }}>
      <h1>OrbitUs</h1>
      <p>Astrology for couples. Landing page placeholder.</p>
      <Link href="/today">Open app</Link>
    </main>
  );
}
