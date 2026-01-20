import { AppSidebar } from "@/components/app-sidebar";
import { SidebarLayout, SidecarTrigger } from "@/components/sidebar/sidebar";
import { SidecarProvider } from "@/components/sidebar/sidebar-context";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidecarProvider>
      <SidebarLayout sidebar={<AppSidebar />}>
        <header className="flex h-16 items-center gap-2 border-b px-4">
          <SidecarTrigger className="-ml-1" />
          <div className="text-muted-foreground">Início</div>
        </header>

        {children}
      </SidebarLayout>
    </SidecarProvider>
  );
}
