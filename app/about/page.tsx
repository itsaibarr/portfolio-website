import Navbar from '@/components/navbar';
import SystemFailureSection from '@/components/SystemFailureSection';
import AlternativeArchitectureSection from '@/components/AlternativeArchitectureSection';
import PhilosophySection from '@/components/PhilosophySection';
import CurrentStateSection from '@/components/CurrentStateSection';
import ConstraintsSection from '@/components/ConstraintsSection';
import GrowthLogicSection from '@/components/GrowthLogicSection';

export default function About() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="pt-8">
        <SystemFailureSection />
        <AlternativeArchitectureSection />
        <PhilosophySection />
        <CurrentStateSection />
        <ConstraintsSection />
        <GrowthLogicSection />
      </main>
    </div>
  );
}
