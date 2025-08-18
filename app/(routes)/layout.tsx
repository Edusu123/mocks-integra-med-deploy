import { AppSidebar } from "@/components/app-sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* <AppSidebar /> */}

      <ScrollArea className="h-screen w-full bg-gradient-to-t from-[#3b451d] to-[#d29d15]">
        <main className="w-full">
          {/* <SidebarTrigger /> */}

          <div className="w-full h-full flex flex-col items-center px-12 pt-6">
            {children}
          </div>
        </main>
      </ScrollArea>
    </SidebarProvider>
  );
}
