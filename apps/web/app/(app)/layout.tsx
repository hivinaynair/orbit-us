export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div style={{ padding: 24 }}>{children}</div>;
}
