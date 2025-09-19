import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, ShieldAlert } from 'lucide-react';

const emergencyContacts = [
  { name: 'Roadside Assistance', number: '1-800-AAA-HELP' },
  { name: 'Accident Support', number: '1-800-277-4786' },
  { name: 'Emergency Services', number: '911' },
  { name: 'Family Contact', number: '1-800-555-1234' },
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
          Quick access to emergency numbers for accident relief.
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
