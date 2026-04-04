import Experience from "../components/homepage/Experience";
import Footer from "../components/homepage/Footer";
import FooterSection from "../components/homepage/FooterSection";
import Header from "../components/homepage/Header";
import HeroSection from "../components/homepage/HeroSection";
import LogoSlider from "../components/homepage/logoSlider";
import MissionSection from "../components/homepage/MissionSection";
import RecentWorks from "../components/homepage/RecentWorks";
import RenewableEnergySection from "../components/homepage/RenewableEnergySection";
import SolarServiceSection from "../components/homepage/SolarServiceSection";
import SolarTextSlider from "../components/homepage/SolarTextSlider";
import StatsCounter from "../components/homepage/StatsCounter";
import Testimonials from "../components/homepage/Testimonials";

export default function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />
      <MissionSection />
      <StatsCounter />
      <SolarTextSlider />
      <SolarServiceSection />
      <RenewableEnergySection />
      <LogoSlider />
      <Testimonials />
      <Experience />
      <RecentWorks />
      <FooterSection />
      <Footer />
    </>
  );
}