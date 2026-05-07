import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Philosophy from "./components/Philosophy";
import Projects from "./components/Projects";
import ToolsTrends from "./components/ToolsTrends";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[6%] top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-[8%] top-16 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-3xl" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <ToolsTrends />
        <Projects />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}

export default App;
