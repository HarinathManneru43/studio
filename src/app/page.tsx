import { DriverCopilotCard } from '@/components/dashboard/driver-copilot-card';
import { EmergencyContactsCard } from '@/components/dashboard/emergency-contacts-card';
import { FuelConsumptionCard } from '@/components/dashboard/fuel-consumption-card';
import { RoadConditionsCard } from '@/components/dashboard/road-conditions-card';
import { TrafficCard } from '@/components/dashboard/traffic-card';
import { WeatherCard } from '@/components/dashboard/weather-card';
import { Header } from '@/components/layout/header';
import { VehicleHealthCard } from '@/components/dashboard/vehicle-health-card';
import { DrivingScoreCard } from '@/components/dashboard/driving-score-card';
import { RecentTripsCard } from '@/components/dashboard/recent-trips-card';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="lg:col-span-2 xl:col-span-3">
              <DriverCopilotCard />
            </div>
            <div className="xl:col-span-1">
              <DrivingScoreCard />
            </div>
            <RoadConditionsCard />
            <WeatherCard />
            <TrafficCard />
            <FuelConsumptionCard />
            <div className="md:col-span-2 lg:col-span-3 xl:col-span-4">
              <VehicleHealthCard />
            </div>
            <div className="md:col-span-2 lg:col-span-3 xl:col-span-4">
                <RecentTripsCard />
            </div>
            <div className="md:col-span-2 lg:col-span-3 xl:col-span-4">
              <EmergencyContactsCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
