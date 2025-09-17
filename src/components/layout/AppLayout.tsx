
"use client";

import React, { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Leaf,
  FlaskConical,
  ShieldCheck,
  Gavel,
  BarChart3,
  BrainCircuit,
  Home,
  Contact,
} from "@/components/icons";
import { Separator } from "@/components/ui/separator";
import Dashboard from "@/components/dashboard/Dashboard";
import FertilizerInfo from "@/components/dashboard/FertilizerInfo";
import PesticideInfo from "@/components/dashboard/PesticideInfo";
import RecommendationTool from "@/components/dashboard/RecommendationTool";
import InteractiveCharts from "@/components/dashboard/InteractiveCharts";
import SafetyGuidelines from "@/components/dashboard/SafetyGuidelines";
import RegulationOverview from "@/components/dashboard/RegulationOverview";
import Contacts from "@/components/dashboard/Contacts";

type View =
  | "dashboard"
  | "fertilizers"
  | "pesticides"
  | "recommendation"
  | "charts"
  | "safety"
  | "regulations"
  | "contacts";

const viewComponents: Record<View, React.ComponentType> = {
  dashboard: Dashboard,
  fertilizers: FertilizerInfo,
  pesticides: PesticideInfo,
  recommendation: RecommendationTool,
  charts: InteractiveCharts,
  safety: SafetyGuidelines,
  regulations: RegulationOverview,
  contacts: Contacts,
};

const viewHeaders: Record<View, string> = {
    dashboard: "Welcome to AgriAware",
    fertilizers: "Fertilizer Information",
    pesticides: "Pesticide Information",
    recommendation: "AI-Powered Recommendations",
    charts: "Interactive Charts",
    safety: "Safety Guidelines",
    regulations: "Regulation Overview",
    contacts: "Contact Us"
}

export default function AppLayout() {
  const [activeView, setActiveView] = useState<View>("dashboard");

  const NavItem = ({
    view,
    icon,
    label,
  }: {
    view: View;
    icon: React.ReactNode;
    label: string;
  }) => (
    <SidebarMenuItem>
      <SidebarMenuButton
        onClick={() => setActiveView(view)}
        isActive={activeView === view}
        tooltip={label}
        className="justify-start"
      >
        {icon}
        <span>{label}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );

  const ActiveComponent = viewComponents[activeView];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
                <Leaf className="text-primary-foreground h-6 w-6" />
            </div>
            <h1 className="text-2xl font-headline font-bold text-sidebar-foreground">
              AgriAware
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <NavItem view="dashboard" icon={<Home />} label="Dashboard" />
            <Separator className="my-2" />
            <NavItem
              view="fertilizers"
              icon={<Leaf />}
              label="Fertilizers"
            />
            <NavItem
              view="pesticides"
              icon={<FlaskConical />}
              label="Pesticides"
            />
            <NavItem
              view="recommendation"
              icon={<BrainCircuit />}
              label="AI Advisor"
            />
            <NavItem
              view="charts"
              icon={<BarChart3 />}
              label="Data Charts"
            />
            <Separator className="my-2" />
            <NavItem
              view="safety"
              icon={<ShieldCheck />}
              label="Safety"
            />
            <NavItem
              view="regulations"
              icon={<Gavel />}
              label="Regulations"
            />
             <Separator className="my-2" />
            <NavItem
              view="contacts"
              icon={<Contact />}
              label="Contacts"
            />
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <header className="flex items-center justify-between p-4 border-b bg-card/80 backdrop-blur-sm">
          <h2 className="text-xl font-bold font-headline">{viewHeaders[activeView]}</h2>
          <SidebarTrigger className="md:hidden" />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <ActiveComponent />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
