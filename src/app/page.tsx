import { DriverCopilotCard } from '@/components/dashboard/driver-copilot-card';
import { EmergencyContactsCard } from '@/components/dashboard/emergency-contacts-card';
import { FuelConsumptionCard } from '@/components/dashboard/fuel-consumption-card';
import { RoadConditionsCard } from '@/components/dashboard/road-conditions-card';
import { TrafficCard } from '@/components/dashboard/traffic-card';
import { WeatherCard } from '@/components/dashboard/weather-card';
import { Header } from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <RoadConditionsCard />
            <WeatherCard />
            <TrafficCard />
            <FuelConsumptionCard />
            <div className="lg:col-span-2">
              <DriverCopilotCard />
            </div>
            <div className="lg:col-span-3">
              <EmergencyContactsCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
