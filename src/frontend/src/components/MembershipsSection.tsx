import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useBackendMutations } from "../hooks/useBackendMutations";

const plans = [
  {
    name: "Basic",
    price: "$29",
    period: "/mo",
    tag: null,
    features: [
      "Access to gym floor",
      "2 group classes/week",
      "Locker room access",
      "Basic fitness assessment",
      "Mobile app access",
    ],
  },
  {
    name: "Pro",
    price: "$59",
    period: "/mo",
    tag: "MOST POPULAR",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "1 PT session/month",
      "Nutrition consultation",
      "Guest pass (2/mo)",
      "Towel & locker service",
    ],
  },
  {
    name: "Elite",
    price: "$99",
    period: "/mo",
    tag: null,
    features: [
      "Everything in Pro",
      "4 PT sessions/month",
      "Custom meal plan",
      "Body composition analysis",
      "Unlimited guest passes",
      "Priority class booking",
      "Recovery & spa access",
    ],
  },
];

export function MembershipsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { submitPlanInquiry, submittingPlan } = useBackendMutations();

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPlan) return;
    const ok = await submitPlanInquiry(name, email, selectedPlan);
    if (ok) {
      toast.success(
        `Thanks ${name}! We'll be in touch about the ${selectedPlan} plan.`,
      );
      setSelectedPlan(null);
      setName("");
      setEmail("");
    } else {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section
      id="memberships"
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
            Pricing
          </p>
          <h2 className="section-title" style={{ color: "white" }}>
            MEMBERSHIP PLANS
          </h2>
          <div
            className="mx-auto mt-4 h-0.5 w-16"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal-item relative flex flex-col p-8 border ${
                plan.tag ? "scale-100 md:scale-105" : ""
              }`}
              style={{
                backgroundColor: plan.tag
                  ? "oklch(0.17 0.008 260)"
                  : "oklch(0.15 0.006 260)",
                borderColor: plan.tag
                  ? "oklch(0.65 0.18 45)"
                  : "oklch(0.25 0.01 260)",
              }}
              data-ocid={`memberships.item.${i + 1}`}
            >
              {plan.tag && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-heading font-bold tracking-widest text-white"
                  style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
                >
                  {plan.tag}
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="font-heading font-bold text-xl uppercase tracking-widest mb-4"
                  style={{ color: plan.tag ? "oklch(0.65 0.18 45)" : "white" }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1">
                  <span
                    className="font-heading font-bold text-5xl"
                    style={{ color: "white" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="font-body text-sm mb-2"
                    style={{ color: "oklch(0.55 0.01 260)" }}
                  >
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "oklch(0.65 0.18 45)" }}
                    />
                    <span
                      className="font-body text-sm"
                      style={{ color: "oklch(0.72 0.01 260)" }}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="w-full py-3 font-heading font-bold text-sm tracking-widest uppercase text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
                onClick={() => setSelectedPlan(plan.name)}
                data-ocid={`memberships.open_modal_button.${i + 1}`}
              >
                SELECT PLAN
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Plan inquiry dialog */}
      <Dialog
        open={!!selectedPlan}
        onOpenChange={(open) => !open && setSelectedPlan(null)}
      >
        <DialogContent
          className="sm:max-w-md"
          style={{
            backgroundColor: "oklch(0.17 0.008 260)",
            borderColor: "oklch(0.25 0.01 260)",
            color: "white",
          }}
          data-ocid="memberships.dialog"
        >
          <DialogHeader>
            <DialogTitle
              className="font-heading uppercase tracking-widest"
              style={{ color: "white" }}
            >
              Join {selectedPlan} Plan
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div>
              <Label
                htmlFor="plan-name"
                className="font-heading text-xs tracking-wider uppercase"
                style={{ color: "oklch(0.6 0.01 260)" }}
              >
                Full Name
              </Label>
              <Input
                id="plan-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Alex Johnson"
                className="mt-1 font-body"
                style={{
                  backgroundColor: "oklch(0.13 0.005 260)",
                  borderColor: "oklch(0.28 0.01 260)",
                  color: "white",
                }}
                data-ocid="memberships.input"
              />
            </div>
            <div>
              <Label
                htmlFor="plan-email"
                className="font-heading text-xs tracking-wider uppercase"
                style={{ color: "oklch(0.6 0.01 260)" }}
              >
                Email Address
              </Label>
              <Input
                id="plan-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="alex@example.com"
                className="mt-1 font-body"
                style={{
                  backgroundColor: "oklch(0.13 0.005 260)",
                  borderColor: "oklch(0.28 0.01 260)",
                  color: "white",
                }}
                data-ocid="memberships.input"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                className="flex-1 py-2.5 font-heading text-sm tracking-widest uppercase border"
                style={{
                  borderColor: "oklch(0.35 0.01 260)",
                  color: "oklch(0.65 0.01 260)",
                }}
                onClick={() => setSelectedPlan(null)}
                data-ocid="memberships.cancel_button"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submittingPlan}
                className="flex-1 py-2.5 font-heading text-sm tracking-widest uppercase text-white flex items-center justify-center gap-2"
                style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
                data-ocid="memberships.submit_button"
              >
                {submittingPlan && <Loader2 className="w-4 h-4 animate-spin" />}
                {submittingPlan ? "Submitting..." : "CONFIRM"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
