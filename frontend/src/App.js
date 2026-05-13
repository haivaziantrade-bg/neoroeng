import "@/styles/landing.scss";
import { LeadFormProvider } from "@/context/LeadFormContext";
import Header from "@/components/Header";
import LeadFormModal from "@/components/LeadFormModal";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Memory from "@/components/sections/Memory";
import Solution from "@/components/sections/Solution";
import Process from "@/components/sections/Process";
import Audio from "@/components/sections/Audio";
import Platform from "@/components/sections/Platform";
import Author from "@/components/sections/Author";
import FinalCTA from "@/components/sections/FinalCTA";

export default function App() {
  return (
    <LeadFormProvider>
      <div className="ne-app" data-testid="ne-app-root">
        <Header />
        <main>
          <Hero />
          <Problem />
          <Memory />
          <Solution />
          <Process />
          <Audio />
          <Platform />
          <Author />
          <FinalCTA />
        </main>
        <footer className="ne-footer" data-testid="site-footer">
          © {new Date().getFullYear()} NeuroEnglish · Premium Neuro Language System
        </footer>
        <LeadFormModal />
      </div>
    </LeadFormProvider>
  );
}
