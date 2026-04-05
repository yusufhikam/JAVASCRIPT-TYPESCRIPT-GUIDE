import { AppSidebar } from "@/components/layout/AppSidebar";
import TopBar from "@/components/layout/TopBar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset>
          <TopBar />
          <main
            className="flex-1 overflow-y-auto"
            style={{ backgroundColor: "var(--bg-base)" }}
          >
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
