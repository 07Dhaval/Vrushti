import AboutHero from "../components/homepage/Aboutus/AboutHero";
import AboutSection from "../components/homepage/Aboutus/Aboutsection";
import CTABanner from "../components/homepage/Aboutus/Ctabanner";
import HistorySection from "../components/homepage/Aboutus/Historysection";
import TeamSection from "../components/homepage/Aboutus/Teamsection";
import VideoBanner from "../components/homepage/Aboutus/Videobanner";
import Footer from "../components/homepage/Footer";
import FooterSection from "../components/homepage/FooterSection";
import Header from "../components/homepage/Header";

export default function AboutUs() {
  return (
    <>
    <Header />
      <AboutHero />
      <AboutSection />
      <HistorySection />
      <VideoBanner />
      <TeamSection />
      <CTABanner />
      <FooterSection />
      <Footer />
    </>
  );
}