import BottomNavbar from "@/components/BottomNavbar";
import ContactSection from "@/components/Contact";
import Expertise from "@/components/Expertise";
// import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowWeWork from "@/components/HowWeWork";
import InfiniteMarquee from "@/components/InfiniteMarquee";
import Navbar from "@/components/Navbar";
import SolutionsSection from "@/components/SolutionsSection";
import WhyNitech from "@/components/WhyNitech";

export default function Home() {
  return (
    <main>

      <Navbar />
      <HeroSection />
      <Expertise />
      <InfiniteMarquee />
      <SolutionsSection />
      <WhyNitech />
      <HowWeWork />
      {/* <CtaSection /> */}
      <ContactSection />
      <Footer />
      <BottomNavbar />
    </main>
  );
}
