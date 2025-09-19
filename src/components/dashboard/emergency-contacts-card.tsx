import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, ShieldAlert } from 'lucide-react';

const emergencyContacts = [
  { name: 'Galactic Rescue Fleet', number: 'GR-911' },
  { name: 'Starship Repair Guild', number: '1-800-FIX-SHIP' },
  { name: 'Interstellar Patrol', number: 'IP-001' },
  { name: 'Local System Authority', number: 'LSA-311' },
];

export function EmergencyContactsCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Distress Signals</CardTitle>
        <ShieldAlert className="w-6 h-6 text-destructive" />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Quick access to emergency frequencies for cosmic relief.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {emergencyContacts.map((contact) => (
            <a key={contact.name} href={`tel:${contact.number}`} className="group">
              <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center text-center h-full transition-colors group-hover:bg-primary/20">
                <Phone className="w-8 h-8 mb-2 text-primary" />
                <p className="font-semibold text-sm">{contact.name}</p>
                <p className="text-lg font-bold text-primary">{contact.number}</p>
              </div>
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
