
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sidebar, SidebarContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from '@/components/ui/sidebar';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HelpCircle, Home as HomeIcon, LifeBuoy, Settings, Shield, User } from 'lucide-react';
import Link from 'next/link';

const faqs = [
    {
        question: "What is Novora?",
        answer: "Novora is an AI-powered driver co-pilot designed to enhance your driving experience by providing real-time data, navigation assistance, and safety features."
    },
    {
        question: "How does the AI Co-pilot work?",
        answer: "The AI Co-pilot uses advanced algorithms to analyze road conditions, traffic, and your driving habits to provide optimal route suggestions and real-time advice."
    },
    {
        question: "Is my data secure?",
        answer: "Yes, we take data privacy very seriously. All your data is encrypted and stored securely. You can manage your data preferences in the Settings page."
    },
    {
        question: "How do I use the SOS button?",
        answer: "In case of an emergency, press the SOS button located at the top of the screen. This will immediately notify your emergency contacts and provide them with your location."
    }
]

export default function FaqPage() {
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
              <Link href="/">
                <SidebarMenuButton>
                  <HomeIcon />
                  Dashboard
                </SidebarMenuButton>
              </Link>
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
              <SidebarMenuButton href="/faq" isActive>
                <HelpCircle />
                FAQ
              </SidebarMenuButton>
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
            <div className="mx-auto max-w-2xl">
              <Card>
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                  <CardDescription>
                    Find answers to common questions about Novora.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                             <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger>{faq.question}</AccordionTrigger>
                                <AccordionContent>
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
