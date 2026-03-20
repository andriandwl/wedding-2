import Navbar from "@/components/Navbar";
import HeroScrollGallery from "@/components/HeroScrollGallery";
import { CoupleStory } from "@/components/HeroScrollGallery";
import TransitionSection from "@/components/TransitionSection";
import LoveStoryScrollStack from "@/components/LoveStoryScrollStack";
import RSVPSection from "@/components/RSVPSection";
import GiftSection from "@/components/GiftSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-[#F5F0E8]">
      {/* Sticky pill navbar */}
      <Navbar />

      {/* Section 1: Full-screen hero → scroll-morphing collage */}
      <HeroScrollGallery />

      {/* Section 2: Couple profiles + love story timeline */}
      <CoupleStory />

      {/* Section 3: Quote + event details + countdown */}
      <TransitionSection />

      {/* Section 4: Love story with polaroid stack animation */}
      <LoveStoryScrollStack />

      {/* Section 5: RSVP form */}
      <RSVPSection />

      {/* Section 6: Gift / digital transfer */}
      <GiftSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}

