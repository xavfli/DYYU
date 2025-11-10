"use client";

import { useState } from "react";
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/icons";
import { MainNav } from "@/components/main-nav";
import { DiagramGenerator } from "@/components/diagram-generator";
import { EReference } from "@/components/e-reference";
import { UserNav } from "@/components/user-nav";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useI18n } from "@/context/i18n-provider";

type View = "diagram-generator" | "e-reference";

export default function Home() {
  const [activeView, setActiveView] = useState<View>("diagram-generator");
  const { t } = useI18n();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
            <Logo className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold group-data-[collapsible=icon]:hidden">{t('e-reference-assistant')}</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <MainNav activeView={activeView} setActiveView={setActiveView} />
        </SidebarContent>
        <SidebarFooter>
          <UserNav />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b h-16 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden"/>
            <h2 className="text-lg font-semibold capitalize">
              {t(activeView)}
            </h2>
          </div>
          <LanguageSwitcher />
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {activeView === "diagram-generator" && <DiagramGenerator />}
          {activeView === "e-reference" && <EReference />}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
