import FooterSection from "../components/homepage/FooterSection";
import Footer from "../components/homepage/Footer";
import Header from "../components/homepage/Header";
import Service from "../components/homepage/Services/ServiceHero";
import SolarServiceSection from "../components/homepage/SolarServiceSection";
import RenewableEnergySection from "../components/homepage/RenewableEnergySection";
import Experience from "../components/homepage/Experience";
import CTABanner from "../components/homepage/Aboutus/Ctabanner";

function ContactPage() {
  return (
    <>
      <Header />
      <Service />
      <SolarServiceSection />
      <RenewableEnergySection />
      <Experience />
      <CTABanner />
      <FooterSection />
      <Footer />
    </>
  );
}

export default ContactPage;
