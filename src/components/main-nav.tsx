"use client";

import { LayoutDashboard, FileText } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

type View = "diagram-generator" | "e-reference";

interface MainNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

export function MainNav({ activeView, setActiveView }: MainNavProps) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={() => setActiveView("diagram-generator")}
          isActive={activeView === "diagram-generator"}
          tooltip="Diagram Generator"
        >
          <LayoutDashboard />
          <span>Diagram Generator</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={() => setActiveView("e-reference")}
          isActive={activeView === "e-reference"}
          tooltip="E-Reference Creation"
        >
          <FileText />
          <span>E-Reference Creation</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
