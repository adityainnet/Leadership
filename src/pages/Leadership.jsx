import HeroSection from "@/components/leadership/HeroSection";
import LeadershipIntro from "@/components/leadership/LeadershipIntro";
import ProfilesSection from "@/components/leadership/ProfilesSection";
import PhilosophySection from "@/components/leadership/PhilosophySection";
import ExpertiseSection from "@/components/leadership/ExpertiseSection";
import CultureValues from "@/components/leadership/CultureValues";
import BlogSection from "@/components/leadership/BlogSection";
import CTASection from "@/components/leadership/CTASection";

export default function Leadership() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <LeadershipIntro />
      <ProfilesSection />
      <PhilosophySection />
      <ExpertiseSection />
      <CultureValues />
      <BlogSection />
      <CTASection />
    </div>
  );
}