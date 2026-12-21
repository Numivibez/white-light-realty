import { useState } from 'react';
import Navbar from './components/Navbar';
import heroBg from './assets/buyImg.jpg';
import Hero from './components/Hero';
import Plans from './components/Plans';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Service';
import PropertyBriefForm from './components/PropertyBriefForm';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('consulting');
  const [selectedPlan, setSelectedPlan] = useState('deluxe');

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <section
        className="relative min-h-screen bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black to-transparent" />
        <div className="relative z-10 min-h-screen flex flex-col">
          <Navbar />
          <Hero />
        </div>
      </section>

      <Plans selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
      <WhyChooseUs />

      <main
        id="brief"
        className="text-white bg-black bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,rgba(24,24,27,0.45)_45%,rgba(0,0,0,1)_85%)] px-4 sm:px-6 py-20"
      >
        <Services
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
        <PropertyBriefForm
          selectedService={selectedService}
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
      </main>

      <footer>
        <Footer />
      </footer>
      
    </div>
  );
}