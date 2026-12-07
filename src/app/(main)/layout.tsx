import { DeviceProvider } from "@/context/DeviceContext";
import AppShell from "@/components/layout/AppShell";
import Toast from "@/components/layout/Toast";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DeviceProvider>
      <AppShell>{children}</AppShell>
      <Toast />
    </DeviceProvider>
  );
}
