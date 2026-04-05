import { useEffect, useRef } from "react";

const categories = [
  {
    label: "Strength",
    description:
      "Build raw power and muscle with progressive overload training using free weights and machines.",
    icon: (
      <svg
        viewBox="0 0 60 60"
        className="w-14 h-14"
        role="img"
        aria-label="Strength training icon"
      >
        <title>Strength training icon</title>
        <g style={{ animation: "float-particle 2s ease-in-out infinite" }}>
          <rect
            x="10"
            y="27"
            width="40"
            height="6"
            rx="3"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <rect
            x="5"
            y="20"
            width="10"
            height="20"
            rx="3"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <rect
            x="45"
            y="20"
            width="10"
            height="20"
            rx="3"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    ),
    count: "120+ exercises",
  },
  {
    label: "Cardio",
    description:
      "Elevate your heart rate, torch calories, and improve cardiovascular endurance with HIIT and steady-state cardio.",
    icon: (
      <svg
        viewBox="0 0 60 60"
        className="w-14 h-14"
        role="img"
        aria-label="Cardio training icon"
      >
        <title>Cardio training icon</title>
        <g style={{ animation: "pulse-glow 1.5s ease-in-out infinite" }}>
          <path
            d="M30 48 L10 28 A12 12 0 0 1 30 16 A12 12 0 0 1 50 28 Z"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polyline
            points="18,30 23,24 28,34 33,20 38,30 42,26"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
    count: "80+ exercises",
  },
  {
    label: "Flexibility",
    description:
      "Increase range of motion, prevent injuries, and improve athletic performance through targeted stretching.",
    icon: (
      <svg
        viewBox="0 0 60 60"
        className="w-14 h-14"
        role="img"
        aria-label="Flexibility training icon"
      >
        <title>Flexibility training icon</title>
        <g style={{ animation: "float-particle 2.5s ease-in-out infinite" }}>
          <circle
            cx="30"
            cy="12"
            r="5"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="17"
            x2="30"
            y2="34"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="24"
            x2="12"
            y2="18"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="24"
            x2="48"
            y2="18"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="34"
            x2="14"
            y2="48"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="34"
            x2="46"
            y2="48"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    ),
    count: "60+ exercises",
  },
  {
    label: "Mobility",
    description:
      "Restore joint health, reduce stiffness, and move freely with functional mobility drills and flows.",
    icon: (
      <svg
        viewBox="0 0 60 60"
        className="w-14 h-14"
        role="img"
        aria-label="Mobility training icon"
      >
        <title>Mobility training icon</title>
        <g style={{ animation: "float-particle 3s ease-in-out infinite" }}>
          <circle
            cx="30"
            cy="30"
            r="18"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2"
            strokeDasharray="6 4"
            opacity="0.5"
          />
          <circle
            cx="30"
            cy="12"
            r="5"
            fill="none"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="17"
            x2="30"
            y2="30"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="26"
            x2="22"
            y2="32"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="26"
            x2="38"
            y2="32"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="30"
            x2="24"
            y2="44"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
          <line
            x1="30"
            y1="30"
            x2="36"
            y2="44"
            stroke="#f36a1f"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    ),
    count: "45+ exercises",
  },
];

export function CategoriesSection() {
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
      (el as HTMLElement).style.animationDelay = `${i * 0.12}s`;
      el.classList.add("opacity-0-initial");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="categories"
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
            Find Your Focus
          </p>
          <h2 className="section-title" style={{ color: "oklch(0.12 0 0)" }}>
            BROWSE WORKOUT CATEGORIES
          </h2>
          <div
            className="mx-auto mt-4 h-0.5 w-16"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              className="reveal-item exercise-card border-2 p-8 flex flex-col items-center text-center gap-4 cursor-pointer group"
              style={{
                borderColor: "oklch(0.65 0.18 45 / 0.3)",
                backgroundColor: "white",
              }}
              data-ocid={`categories.item.${i + 1}`}
            >
              <div className="group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>
              <div>
                <h3
                  className="font-heading font-bold text-lg uppercase tracking-wide mb-1"
                  style={{ color: "oklch(0.12 0 0)" }}
                >
                  {cat.label}
                </h3>
                <p
                  className="text-xs font-heading font-medium tracking-wider mb-3"
                  style={{ color: "oklch(0.65 0.18 45)" }}
                >
                  {cat.count}
                </p>
                <p
                  className="font-body text-xs leading-relaxed"
                  style={{ color: "oklch(0.45 0.01 260)" }}
                >
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
