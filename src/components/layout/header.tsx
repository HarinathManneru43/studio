import { Settings, Shield, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { SidebarTrigger } from '../ui/sidebar';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-7xl items-center">
        <div className="mr-4 flex items-center">
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
            <Link href="/" className="mr-6 flex items-center space-x-2 md:hidden">
                <Shield className="h-6 w-6 text-primary" />
                <span className="font-bold inline-block">Novora</span>
            </Link>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
          <Button variant="destructive" size="sm">
            <AlertTriangle className="h-4 w-4 mr-2" />
            SOS
          </Button>
          <Link href="/settings">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Settings</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
