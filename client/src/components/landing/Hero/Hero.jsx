import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28">

      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <HeroLeft />

          <HeroRight />

        </div>

      </div>

    </section>
  );
}

export default Hero;