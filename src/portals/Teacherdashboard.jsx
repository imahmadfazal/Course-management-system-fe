import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import HeroSection from "./components/HeroSection";
import StatsRow from "./components/StatsRow";
import AttendanceCard from "./components/AttendanceCard";
import MarksCard from "./components/MarksCard";
import ScheduleStrip from "./components/ScheduleStrip";

export default function TeacherDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-950 font-sans overflow-hidden">
      <Sidebar isOpen={sidebarOpen} />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Topbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
        />

        <div className="flex-1 overflow-y-auto">
          <HeroSection />
          <StatsRow />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mx-6 mt-6 mb-6">
            <AttendanceCard />
            <MarksCard />
          </div>

          <ScheduleStrip />
        </div>
      </main>
    </div>
  );
}
