"use client";

import { LayoutDashboard, FileText } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { useI18n } from "@/context/i18n-provider";


type View = "diagram-generator" | "e-reference";

interface MainNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

export function MainNav({ activeView, setActiveView }: MainNavProps) {
  const { t } = useI18n();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={() => setActiveView("diagram-generator")}
          isActive={activeView === "diagram-generator"}
          tooltip={t("diagram-generator")}
        >
          <LayoutDashboard />
          <span>{t("diagram-generator")}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={() => setActiveView("e-reference")}
          isActive={activeView === "e-reference"}
          tooltip={t("e-reference")}
        >
          <FileText />
          <span>{t("e-reference")}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
