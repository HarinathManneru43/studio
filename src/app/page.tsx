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
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-12">
              <AIAssistantCard />
            </div>

            <div className="lg:col-span-4">
              <DrivingScoreCard />
            </div>
            <div className="lg:col-span-8">
              <RecentTripsCard />
            </div>

            <div className="lg:col-span-5">
              <VehicleHealthCard />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
                <WeatherCard />
                <RoadConditionsCard />
                <TrafficCard />
            </div>
            
            <div className="lg:col-span-3">
              <FuelConsumptionCard />
            </div>
             <div className="lg:col-span-9">
              <EmergencyContactsCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
