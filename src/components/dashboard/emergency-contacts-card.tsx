
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, ShieldAlert, LifeBuoy, Ambulance, User } from 'lucide-react';

const emergencyContacts = [
  { name: 'National Emergency', number: '911', icon: <Ambulance className="w-8 h-8 text-destructive" /> },
  { name: 'Roadside Assistance', number: '1-800-222-4357', icon: <LifeBuoy className="w-8 h-8 text-primary" /> },
  { name: 'Insurance Provider', number: '1-800-555-0199', icon: <ShieldAlert className="w-8 h-8 text-primary" /> },
  { name: 'Personal Contact', number: '1-800-555-1234', icon: <User className="w-8 h-8 text-primary" /> },
];

export function EmergencyContactsCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Emergency Contacts</CardTitle>
        <ShieldAlert className="w-6 h-6 text-destructive" />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Quick access to critical support numbers in case of an emergency.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {emergencyContacts.map((contact) => (
            <a key={contact.name} href={`tel:${contact.number}`} className="group">
              <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center text-center h-full transition-colors group-hover:bg-primary/20 aspect-square">
                {contact.icon}
                <p className="font-semibold text-sm mt-3">{contact.name}</p>
                <p className="text-lg font-bold text-primary mt-1">{contact.number}</p>
              </div>
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
