import { Dashboard } from "@/components/dashboard";

export const metadata = { title: "dashboard · fieldkit" };

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-element py-section">
      <Dashboard />
    </main>
  );
}
