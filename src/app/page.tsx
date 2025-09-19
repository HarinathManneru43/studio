import { AIAssistantCard } from '@/components/dashboard/driver-copilot-card';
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
        <div className="mx-auto max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <AIAssistantCard />
            </div>
            <div className="lg:col-span-4">
              <DrivingScoreCard />
            </div>
            <div className="lg:col-span-4">
              <VehicleHealthCard />
            </div>
             <div className="lg:col-span-8">
              <RecentTripsCard />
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
                <FuelConsumptionCard />
            </div>
            <div className="lg:col-span-12">
              <EmergencyContactsCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
