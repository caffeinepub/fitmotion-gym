import { Facebook, Instagram, Twitter } from "lucide-react";
import { useEffect, useRef } from "react";

const trainers = [
  {
    name: "Sarah Mitchell",
    role: "Strength & Conditioning Coach",
    bio: "NSCA-certified coach with 8+ years helping athletes and everyday people build functional strength. Former collegiate sprinter with a passion for biomechanics.",
    image: "/assets/generated/trainer-sarah.dim_400x500.jpg",
    specialty: "Strength Training",
    socialLabel: ["Instagram Sarah", "Twitter Sarah", "Facebook Sarah"],
  },
  {
    name: "Marcus Reid",
    role: "HIIT & Performance Trainer",
    bio: "Ex-military fitness instructor turned elite personal trainer. Specializes in high-intensity interval training, fat loss protocols, and athletic performance.",
    image: "/assets/generated/trainer-marcus.dim_400x500.jpg",
    specialty: "HIIT & Cardio",
    socialLabel: ["Instagram Marcus", "Twitter Marcus", "Facebook Marcus"],
  },
  {
    name: "Elena Vasquez",
    role: "Yoga & Mobility Specialist",
    bio: "500-hour RYT with a background in physical therapy. Her approach integrates yoga, breath work, and movement science for sustainable flexibility gains.",
    image: "/assets/generated/trainer-elena.dim_400x500.jpg",
    specialty: "Yoga & Flexibility",
    socialLabel: ["Instagram Elena", "Twitter Elena", "Facebook Elena"],
  },
];

const socialIcons = [Instagram, Twitter, Facebook];

export function TrainersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-scroll-in");
            entry.target.classList.remove("opacity-0-initial");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    const items = section.querySelectorAll(".reveal-item");
    items.forEach((el, i) => {
      (el as HTMLElement).style.animationDelay = `${i * 0.15}s`;
      el.classList.add("opacity-0-initial");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="trainers"
      ref={sectionRef}
      className="py-20"
      style={{ backgroundColor: "oklch(0.97 0 0)" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 reveal-item">
          <p
            className="font-heading text-sm tracking-[0.3em] uppercase mb-3 font-medium"
            style={{ color: "oklch(0.65 0.18 45)" }}
          >
            Expert Guidance
          </p>
          <h2 className="section-title" style={{ color: "oklch(0.12 0 0)" }}>
            TRAIN WITH THE BEST
          </h2>
          <div
            className="mx-auto mt-4 h-0.5 w-16"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainers.map((trainer, i) => (
            <div
              key={trainer.name}
              className="reveal-item exercise-card overflow-hidden"
              style={{
                backgroundColor: "white",
                border: "1px solid oklch(0.88 0 0)",
              }}
              data-ocid={`trainers.item.${i + 1}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-16"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <div
                  className="absolute top-4 left-4 px-3 py-1 text-xs font-heading font-bold tracking-wider text-white"
                  style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
                >
                  {trainer.specialty}
                </div>
              </div>

              <div className="p-6">
                <h3
                  className="font-heading font-bold text-lg uppercase tracking-wide"
                  style={{ color: "oklch(0.12 0 0)" }}
                >
                  {trainer.name}
                </h3>
                <p
                  className="font-heading text-xs tracking-wider uppercase mt-1 mb-3"
                  style={{ color: "oklch(0.65 0.18 45)" }}
                >
                  {trainer.role}
                </p>
                <p
                  className="font-body text-xs leading-relaxed mb-4"
                  style={{ color: "oklch(0.45 0.01 260)" }}
                >
                  {trainer.bio}
                </p>

                <div className="flex gap-3">
                  {socialIcons.map((Icon, j) => (
                    <button
                      key={trainer.socialLabel[j]}
                      type="button"
                      aria-label={trainer.socialLabel[j]}
                      className="w-8 h-8 flex items-center justify-center border transition-all duration-200 hover:border-orange-400"
                      style={{
                        borderColor: "oklch(0.85 0 0)",
                        color: "oklch(0.45 0.01 260)",
                      }}
                      data-ocid={`trainers.secondary_button.${i + 1}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
