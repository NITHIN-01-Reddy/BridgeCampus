import Navbar from "../../components/landing/Navbar";
import AnimatedBackground from "../../components/landing/AnimatedBackground";
import Hero from "../../components/landing/Hero/Hero";
import TrustedBy from "../../components/landing/TrustedBy";
import Features from "../../components/landing/Features";
import PlatformPreview from "../../components/landing/PlatformPreview";
import Footer from "../../components/landing/Footer";

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">

      {/* Animated Background */}

      <AnimatedBackground />

      {/* Content */}

      <div className="relative z-10">

        <Navbar />

        <main>

          <Hero />

          <TrustedBy />

          <Features />
          <PlatformPreview />
          <Footer />

        </main>

      </div>

    </div>
  );
}

export default Home;