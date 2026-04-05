import { ParticleField } from "./ParticleField";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.10 0.01 260) 0%, oklch(0.14 0.02 250) 40%, oklch(0.16 0.04 40) 100%)",
      }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/assets/generated/gym-hero.dim_1920x1080.jpg')`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(10, 12, 18, 0.68)" }}
      />

      {/* Particles */}
      <ParticleField />

      {/* Orange accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p
          className="font-heading text-sm tracking-[0.3em] uppercase mb-4 font-medium"
          style={{ color: "oklch(0.65 0.18 45)" }}
        >
          Peak Performance Gym
        </p>
        <h1
          className="font-heading font-bold uppercase text-white hero-text-glow mb-6"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            letterSpacing: "0.04em",
            lineHeight: 1.1,
          }}
        >
          UNLEASH YOUR
          <br />
          <span style={{ color: "oklch(0.65 0.18 45)" }}>POTENTIAL</span>
        </h1>
        <p
          className="font-body text-lg mb-10 max-w-xl mx-auto"
          style={{ color: "oklch(0.78 0.01 260)" }}
        >
          Transform your body and mind with science-backed workouts, expert
          trainers, and animated exercise guides.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#exercises"
            className="gym-btn-orange inline-block px-8 py-3.5 font-heading font-semibold text-sm tracking-widest rounded-none text-white"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
            data-ocid="hero.primary_button"
          >
            START YOUR JOURNEY
          </a>
          <a
            href="#categories"
            className="gym-btn-outline inline-block px-8 py-3.5 font-heading font-semibold text-sm tracking-widest rounded-none"
            data-ocid="hero.secondary_button"
          >
            EXPLORE WORKOUTS
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { val: "500+", label: "Members" },
            { val: "50+", label: "Classes/Week" },
            { val: "12", label: "Expert Trainers" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="font-heading font-bold text-2xl"
                style={{ color: "oklch(0.65 0.18 45)" }}
              >
                {s.val}
              </div>
              <div
                className="font-body text-xs tracking-wider uppercase mt-1"
                style={{ color: "oklch(0.6 0.01 260)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span
          className="font-body text-xs tracking-widest uppercase"
          style={{ color: "oklch(0.5 0.01 260)" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-8 animate-pulse"
          style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
        />
      </div>
    </section>
  );
}
