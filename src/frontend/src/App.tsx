import { Toaster } from "@/components/ui/sonner";
import { CategoriesSection } from "./components/CategoriesSection";
import { ContactSection } from "./components/ContactSection";
import { ExercisesSection } from "./components/ExercisesSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { MembershipsSection } from "./components/MembershipsSection";
import { Navbar } from "./components/Navbar";
import { TrainersSection } from "./components/TrainersSection";

export default function App() {
  return (
    <div className="min-h-screen">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <ExercisesSection />
        <CategoriesSection />
        <MembershipsSection />
        <TrainersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
