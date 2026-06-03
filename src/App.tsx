import Hero from "./components/Hero";
import DemoLab from "./components/DemoLab";
import Workflow from "./components/Workflow";
import Phases from "./components/Phases";
import TechStack from "./components/TechStack";
import DashboardPreview from "./components/DashboardPreview";
import Assistant from "./components/Assistant";
import Closing from "./components/Closing";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-emerald-300/30 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-green-200/40 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-teal-200/25 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative">
        <Navbar />
        <Hero />
        <DemoLab />
        <Workflow />
        <Phases />
        <DashboardPreview />
        <TechStack />
        <Assistant />
        <Closing />
        <Footer />
      </div>
    </div>
  );
}
