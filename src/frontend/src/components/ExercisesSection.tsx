import { useEffect, useRef } from "react";
import {
  BicepCurlSVG,
  BurpeeSVG,
  DeadliftSVG,
  HighKneesSVG,
  JumpingJackSVG,
  LungeSVG,
  MountainClimberSVG,
  PlankSVG,
  PushUpSVG,
  ShoulderPressSVG,
  SquatSVG,
  TricepDipSVG,
} from "./ExerciseSVGs";

interface Exercise {
  name: string;
  muscle: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  description: string;
  SVGComponent: React.FC;
}

const EXERCISES: Exercise[] = [
  {
    name: "Push-Up",
    muscle: "CHEST & ARMS",
    difficulty: "BEGINNER",
    description:
      "Classic bodyweight movement building chest, triceps, and shoulder strength.",
    SVGComponent: PushUpSVG,
  },
  {
    name: "Squat",
    muscle: "LEGS & GLUTES",
    difficulty: "BEGINNER",
    description:
      "The king of lower-body exercises targeting quads, hamstrings, and glutes.",
    SVGComponent: SquatSVG,
  },
  {
    name: "Jumping Jack",
    muscle: "FULL BODY",
    difficulty: "BEGINNER",
    description:
      "High-energy cardio movement that elevates heart rate and burns calories fast.",
    SVGComponent: JumpingJackSVG,
  },
  {
    name: "Lunge",
    muscle: "LEGS & CORE",
    difficulty: "BEGINNER",
    description:
      "Alternating forward steps that build single-leg strength and balance.",
    SVGComponent: LungeSVG,
  },
  {
    name: "Burpee",
    muscle: "FULL BODY",
    difficulty: "ADVANCED",
    description:
      "Total-body explosive movement combining a squat, plank, and jump.",
    SVGComponent: BurpeeSVG,
  },
  {
    name: "Plank",
    muscle: "CORE",
    difficulty: "BEGINNER",
    description:
      "Isometric hold that builds core stability, posture, and endurance.",
    SVGComponent: PlankSVG,
  },
  {
    name: "Bicep Curl",
    muscle: "BICEPS",
    difficulty: "BEGINNER",
    description:
      "Isolated arm movement targeting the biceps brachii through a full range of motion.",
    SVGComponent: BicepCurlSVG,
  },
  {
    name: "Deadlift",
    muscle: "BACK & LEGS",
    difficulty: "ADVANCED",
    description:
      "Compound hip hinge movement building total posterior chain strength.",
    SVGComponent: DeadliftSVG,
  },
  {
    name: "Mountain Climber",
    muscle: "CORE & CARDIO",
    difficulty: "INTERMEDIATE",
    description:
      "Dynamic plank variation driving knees to chest for core and cardio conditioning.",
    SVGComponent: MountainClimberSVG,
  },
  {
    name: "High Knees",
    muscle: "LEGS & CARDIO",
    difficulty: "INTERMEDIATE",
    description:
      "Running in place with exaggerated knee lift to build speed and coordination.",
    SVGComponent: HighKneesSVG,
  },
  {
    name: "Tricep Dip",
    muscle: "TRICEPS",
    difficulty: "INTERMEDIATE",
    description:
      "Bodyweight dip targeting the triceps and anterior deltoids using parallel bars.",
    SVGComponent: TricepDipSVG,
  },
  {
    name: "Shoulder Press",
    muscle: "SHOULDERS",
    difficulty: "INTERMEDIATE",
    description:
      "Overhead pressing movement building shoulder mass, strength, and stability.",
    SVGComponent: ShoulderPressSVG,
  },
];

const difficultyColors: Record<string, { bg: string; text: string }> = {
  BEGINNER: { bg: "oklch(0.38 0.1 145)", text: "white" },
  INTERMEDIATE: { bg: "oklch(0.65 0.18 85)", text: "white" },
  ADVANCED: { bg: "oklch(0.55 0.2 25)", text: "white" },
};

function ExerciseCard({
  exercise,
  index,
}: { exercise: Exercise; index: number }) {
  const { SVGComponent } = exercise;
  const colors = difficultyColors[exercise.difficulty];

  return (
    <div
      className="exercise-card reveal-item rounded-none border p-5 flex flex-col gap-3"
      style={{
        backgroundColor: "oklch(0.17 0.008 260)",
        borderColor: "oklch(0.25 0.01 260)",
        animationDelay: `${(index % 4) * 0.1}s`,
      }}
      data-ocid={`exercises.item.${index + 1}`}
    >
      <div
        className="w-full flex items-center justify-center rounded-sm"
        style={{
          height: "150px",
          backgroundColor: "oklch(0.13 0.005 260)",
          border: "1px solid oklch(0.22 0.01 260)",
        }}
      >
        <div className="w-[130px] h-[130px]">
          <SVGComponent />
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span
          className="text-xs font-heading font-semibold px-2 py-0.5 tracking-wider"
          style={{
            backgroundColor: "oklch(0.65 0.18 45 / 0.15)",
            color: "oklch(0.65 0.18 45)",
            border: "1px solid oklch(0.65 0.18 45 / 0.3)",
          }}
        >
          {exercise.muscle}
        </span>
        <span
          className="text-xs font-heading font-semibold px-2 py-0.5 tracking-wider"
          style={{ backgroundColor: colors.bg, color: colors.text }}
        >
          {exercise.difficulty}
        </span>
      </div>

      <h3
        className="font-heading font-bold uppercase text-base tracking-wide"
        style={{ color: "white" }}
      >
        {exercise.name}
      </h3>

      <p
        className="font-body text-xs leading-relaxed"
        style={{ color: "oklch(0.6 0.01 260)" }}
      >
        {exercise.description}
      </p>
    </div>
  );
}

export function ExercisesSection() {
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
      { threshold: 0.1 },
    );

    const items = section.querySelectorAll(".reveal-item");
    items.forEach((item, i) => {
      (item as HTMLElement).style.animationDelay = `${i * 0.07}s`;
      item.classList.add("opacity-0-initial");
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="exercises"
      ref={sectionRef}
      className="py-20"
      style={{ backgroundColor: "oklch(0.13 0.005 260)" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 reveal-item">
          <p
            className="font-heading text-sm tracking-[0.3em] uppercase mb-3 font-medium"
            style={{ color: "oklch(0.65 0.18 45)" }}
          >
            Get Moving
          </p>
          <h2 className="section-title" style={{ color: "white" }}>
            EXERCISE LIBRARY
          </h2>
          <div
            className="mx-auto mt-4 h-0.5 w-16"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
          />
          <p
            className="mt-4 font-body text-sm max-w-xl mx-auto"
            style={{ color: "oklch(0.6 0.01 260)" }}
          >
            Each exercise is animated with a stick figure demonstrating the
            movement. Loop through perfect form.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {EXERCISES.map((exercise, i) => (
            <ExerciseCard key={exercise.name} exercise={exercise} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
