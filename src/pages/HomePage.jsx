import HeroSection from '../components/HeroSection';
import MuqarnasDivider from '../components/MuqarnasDivider';
import PrayerTimesSection from '../components/PrayerTimesSection';
import StatsBanner from '../components/StatsBanner';
import JummaSection from '../components/JummaSection';
import MapSection from '../components/MapSection';
import NotificationSignup from '../components/NotificationSignup';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MuqarnasDivider />
      <PrayerTimesSection />
      <StatsBanner />
      <JummaSection />
      <MapSection />
      <NotificationSignup />
    </>
  );
}
