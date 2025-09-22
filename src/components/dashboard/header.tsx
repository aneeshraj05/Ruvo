import { SidebarTrigger } from "@/components/ui/sidebar";
import { Atom } from "lucide-react";
import Link from "next/link";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
       <div className="flex items-center gap-2 md:hidden">
        <SidebarTrigger />
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Atom className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg">STEM Voyage</span>
        </Link>
       </div>
    </header>
  );
}
