
import { Header } from '@/components/layout/header';
import { SidebarProvider, Sidebar, SidebarInset, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home as HomeIcon, Settings, Shield, User, LifeBuoy, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { AIAssistantCard } from '@/components/dashboard/driver-copilot-card';
import { WeatherCard } from '@/components/dashboard/weather-card';
import { RoadConditionsCard } from '@/components/dashboard/road-conditions-card';
import { TrafficCard } from '@/components/dashboard/traffic-card';
import { DrivingScoreCard } from '@/components/dashboard/driving-score-card';
import { FuelConsumptionCard } from '@/components/dashboard/fuel-consumption-card';
import { VehicleHealthCard } from '@/components/dashboard/vehicle-health-card';
import { RecentTripsCard } from '@/components/dashboard/recent-trips-card';
import { EmergencyContactsCard } from '@/components/dashboard/emergency-contacts-card';
import { NearbyServicesCard } from '@/components/dashboard/nearby-services-card';
import { DriverStatusCard } from '@/components/dashboard/driver-status-card';
import { Toaster } from '@/components/ui/toaster';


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
                         <Link href="/settings">
                            <SidebarMenuButton>
                                <User />
                                Profile
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="/" isActive>
                            <HomeIcon />
                            Dashboard
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <Link href="/help">
                            <SidebarMenuButton>
                                <LifeBuoy />
                                Help & Support
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <Link href="/faq">
                            <SidebarMenuButton>
                                <HelpCircle />
                                FAQ
                            </SidebarMenuButton>
                        </Link>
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
                            <div className="lg:col-span-8">
                                <AIAssistantCard />
                            </div>
                            <div className="lg:col-span-4 grid grid-cols-1 gap-6">
                                <DrivingScoreCard />
                                <FuelConsumptionCard />
                            </div>
                             <div className="lg:col-span-3">
                                <WeatherCard />
                            </div>
                            <div className="lg:col-span-3">
                                <RoadConditionsCard />
                            </div>
                            <div className="lg:col-span-3">
                                <TrafficCard />
                            </div>
                            <div className="lg:col-span-3">
                                <DriverStatusCard />
                            </div>
                            <div className="lg:col-span-7">
                                <VehicleHealthCard />
                            </div>
                            <div className="lg:col-span-5">
                                <NearbyServicesCard />
                            </div>
                             <div className="lg:col-span-12">
                                <RecentTripsCard />
                            </div>
                            <div className="lg:col-span-12">
                                <EmergencyContactsCard />
                            </div>
                        </div>
                    </div>
                </main>
                <Toaster />
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
