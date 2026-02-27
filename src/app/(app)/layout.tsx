import { AppNav } from "src/components/navigation/AppNav";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="app-layout">
      <div className="nav-content">{children}</div>
      <AppNav />
    </div>
  );
}
