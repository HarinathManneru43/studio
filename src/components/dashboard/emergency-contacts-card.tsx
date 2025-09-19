
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, ShieldAlert, LifeBuoy, Ambulance, User, Building } from 'lucide-react';

const emergencyContacts = [
  { name: 'National Emergency', number: '112', icon: <ShieldAlert className="w-6 h-6 text-destructive" /> },
  { name: 'NHAI', number: '1033', icon: <Building className="w-6 h-6 text-primary" /> },
  { name: 'Ambulance', number: '102', icon: <Ambulance className="w-6 h-6 text-destructive" /> },
  { name: 'Relative', number: '1-800-555-1234', icon: <User className="w-6 h-6 text-primary" /> },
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
