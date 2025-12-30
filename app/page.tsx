"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PulseContainer } from "@/components/organisms/PulseContainer";
import { TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1419]">
      <div className="container mx-auto px-3 sm:px-6 py-5 sm:py-8 max-w-[1600px]">
        <header className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-1.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#1a1f29] border border-[#2d3748] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#3b82f6]" strokeWidth={2.5} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#e8eaed] tracking-tight">
              Pulse
            </h1>
          </div>
          <p className="text-sm sm:text-[15px] text-[#9ca3af] ml-12 sm:ml-[52px]">
            Discover trending tokens in real-time
          </p>
        </header>

        <Tabs defaultValue="new" className="w-full">
          <TabsList className="mb-5 sm:mb-6 w-full sm:w-auto bg-[#1a1f29] border border-[#2d3748] p-1">
            <TabsTrigger value="new" className="flex-1 sm:flex-none text-xs sm:text-sm">New Pairs</TabsTrigger>
            <TabsTrigger value="final" className="flex-1 sm:flex-none text-xs sm:text-sm">Final Stretch</TabsTrigger>
            <TabsTrigger value="migrated" className="flex-1 sm:flex-none text-xs sm:text-sm">Migrated</TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="mt-0">
            <div className="bg-[#1a1f29] rounded-xl border border-[#2d3748] overflow-hidden shadow-lg">
              <PulseContainer category="new" />
            </div>
          </TabsContent>

          <TabsContent value="final" className="mt-0">
            <div className="bg-[#1a1f29] rounded-xl border border-[#2d3748] overflow-hidden shadow-lg">
              <PulseContainer category="final" />
            </div>
          </TabsContent>

          <TabsContent value="migrated" className="mt-0">
            <div className="bg-[#1a1f29] rounded-xl border border-[#2d3748] overflow-hidden shadow-lg">
              <PulseContainer category="migrated" />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
