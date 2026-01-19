import { AppSidebar } from "@/components/app-sidebar";
import { SidebarLayout, SidecarTrigger } from "@/components/sidebar/sidebar";
import { SidecarProvider } from "@/components/sidebar/sidebar-context";

export default function Page() {
  return (
    <SidecarProvider>
      <SidebarLayout sidebar={<AppSidebar />}>
        <header className="flex h-16 items-center gap-2 border-b px-4">
          <SidecarTrigger className="-ml-1" />
          <div className="text-muted-foreground">Início</div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div>
      </SidebarLayout>
    </SidecarProvider>
  );
}
