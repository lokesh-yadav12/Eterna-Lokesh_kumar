"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PulseContainer } from "@/components/organisms/PulseContainer";
import { Activity } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-gray-950">
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-[1600px]">
        <header className="mb-4 sm:mb-8">
          <div className="flex items-center gap-2 sm:gap-3 mb-2">
            <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Pulse
            </h1>
          </div>
          <p className="text-sm sm:text-base text-gray-400">
            Real-time token discovery and trading opportunities
          </p>
        </header>

        <Tabs defaultValue="new" className="w-full">
          <TabsList className="mb-4 sm:mb-6 w-full sm:w-auto">
            <TabsTrigger value="new" className="flex-1 sm:flex-none text-xs sm:text-sm">New Pairs</TabsTrigger>
            <TabsTrigger value="final" className="flex-1 sm:flex-none text-xs sm:text-sm">Final Stretch</TabsTrigger>
            <TabsTrigger value="migrated" className="flex-1 sm:flex-none text-xs sm:text-sm">Migrated</TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="mt-0">
            <div className="bg-gray-950/50 rounded-lg border border-gray-800 overflow-hidden">
              <PulseContainer category="new" />
            </div>
          </TabsContent>

          <TabsContent value="final" className="mt-0">
            <div className="bg-gray-950/50 rounded-lg border border-gray-800 overflow-hidden">
              <PulseContainer category="final" />
            </div>
          </TabsContent>

          <TabsContent value="migrated" className="mt-0">
            <div className="bg-gray-950/50 rounded-lg border border-gray-800 overflow-hidden">
              <PulseContainer category="migrated" />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
