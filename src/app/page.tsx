
import { Header } from '@/components/layout/header';
import { SidebarProvider, Sidebar, SidebarInset, SidebarContent, SidebarHeader, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home as HomeIcon, Settings, Bot, Shield } from 'lucide-react';
import Link from 'next/link';
import { AIAssistantCard } from '@/components/dashboard/driver-copilot-card';
import { WeatherCard } from '@/components/dashboard/weather-card';
import { RoadConditionsCard } from '@/components/dashboard/road-conditions-card';
import { TrafficCard } from '@/components/dashboard/traffic-card';

export default function Home() {
  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center gap-2 p-2">
                    <Shield className="w-6 h-6 text-primary" />
                    <span className="text-lg font-semibold">Novora</span>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="/" isActive>
                            <HomeIcon />
                            Dashboard
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                         <Link href="/settings">
                            <SidebarMenuButton>
                                <Settings />
                                Settings
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1 p-4 sm:p-6 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            <div className="lg:col-span-12">
                                <AIAssistantCard />
                            </div>
                            <div className="lg:col-span-4">
                                <WeatherCard />
                            </div>
                            <div className="lg:col-span-4">
                                <RoadConditionsCard />
                            </div>
                            <div className="lg:col-span-4">
                                <TrafficCard />
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
