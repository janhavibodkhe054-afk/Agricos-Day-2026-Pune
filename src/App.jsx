import React from "react";
import AgricosHeroSection from "./sections/AgricosHeroSection";
import AboutEventSection from "./sections/AboutEventSection";
import AgroIdolAwardsSection from "./sections/AgroIdolAwardsSection";
import ChiefGuestSection from "./sections/ChiefGuestSection";
import EventDetailsSection from "./sections/EventDetailsSection";
import RegistrationFormSection from "./sections/RegistrationFormSection";
import Footer from "./sections/Footer";

function App() {
  return (
    <main className="min-h-screen bg-[#faf6ee]">
      <AgricosHeroSection />
      <AboutEventSection/>
      <AgroIdolAwardsSection/>
      <ChiefGuestSection/>
      {/* <EventDetailsSection/> */}
      <RegistrationFormSection/>
      <Footer/>
      {/* Pudhche sections ithe add karu shakta */}
    </main>
  );
}

export default App;