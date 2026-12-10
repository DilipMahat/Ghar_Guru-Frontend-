import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Reveal from "../components/common/Reveal";
import ScrollProgress from "../components/common/ScrollProgress";
import SmoothScroll from "../components/common/SmoothScroll";
import ScrollHero from "../components/home/ScrollHero";
import StatsMarquee from "../components/home/StatsMarquee";
import TopTutors from "../components/home/TopTutors";
import Features from "../components/home/Features";

function Home() {
  return (
    <main className="min-h-screen">
      <SmoothScroll />
      <ScrollProgress />

      <Navbar />
      <ScrollHero />
      <StatsMarquee />

      <Reveal>
        <TopTutors />
      </Reveal>

      <Features />

      {/* HowItWorks will come here */}

      <Footer />
    </main>
  );
}

export default Home;
