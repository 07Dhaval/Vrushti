import FooterSection from "../components/homepage/FooterSection";
import Footer from "../components/homepage/Footer";
import Header from "../components/homepage/Header";
import ContactHero from "../components/homepage/ContactUs/ContactHero";
import EnergyAbout from "../components/homepage/ContactUs/EnergyAbout";
import QuoteSection from "../components/homepage/ContactUs/QuoteSection";


function ContactPage() {
  return (
    <>
      <Header />
      <ContactHero />
      <EnergyAbout/>
      <QuoteSection />
      <FooterSection />
      <Footer />
    </>
  );
}

export default ContactPage;