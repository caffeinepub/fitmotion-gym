import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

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
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    setSending(false);
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  }

  const contactInfo = [
    {
      icon: MapPin,
      label: "Address",
      value: "2450 Fitness Blvd, Athletic District, NY 10001",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon\u2013Fri: 5am\u201311pm  |  Sat\u2013Sun: 6am\u201310pm",
    },
    { icon: Phone, label: "Phone", value: "+1 (212) 555-0198" },
    { icon: Mail, label: "Email", value: "info@fitmotion.gym" },
  ];

  return (
    <section
      id="contact"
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
            Get In Touch
          </p>
          <h2 className="section-title" style={{ color: "white" }}>
            VISIT US
          </h2>
          <div
            className="mx-auto mt-4 h-0.5 w-16"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div
              className="reveal-item space-y-5 p-8 border"
              style={{
                backgroundColor: "oklch(0.17 0.008 260)",
                borderColor: "oklch(0.25 0.01 260)",
              }}
            >
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: "oklch(0.65 0.18 45 / 0.15)" }}
                  >
                    <item.icon
                      className="w-4 h-4"
                      style={{ color: "oklch(0.65 0.18 45)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-heading text-xs tracking-wider uppercase"
                      style={{ color: "oklch(0.55 0.01 260)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="font-body text-sm mt-0.5"
                      style={{ color: "oklch(0.82 0.01 260)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="reveal-item relative h-48 overflow-hidden border flex items-center justify-center"
              style={{
                backgroundColor: "oklch(0.17 0.008 260)",
                borderColor: "oklch(0.25 0.01 260)",
              }}
              data-ocid="contact.map_marker"
            >
              <div className="text-center">
                <MapPin
                  className="w-10 h-10 mx-auto mb-3"
                  style={{ color: "oklch(0.65 0.18 45)" }}
                />
                <p
                  className="font-heading text-sm tracking-widest uppercase"
                  style={{ color: "oklch(0.55 0.01 260)" }}
                >
                  2450 Fitness Blvd, New York
                </p>
              </div>
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(oklch(0.65 0.18 45) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.18 45) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
            </div>
          </div>

          <div
            className="reveal-item p-8 border"
            style={{
              backgroundColor: "oklch(0.17 0.008 260)",
              borderColor: "oklch(0.25 0.01 260)",
            }}
          >
            <h3
              className="font-heading font-bold text-lg uppercase tracking-widest mb-6"
              style={{ color: "white" }}
            >
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label
                  htmlFor="contact-name"
                  className="font-heading text-xs tracking-wider uppercase"
                  style={{ color: "oklch(0.6 0.01 260)" }}
                >
                  Your Name
                </Label>
                <Input
                  id="contact-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  placeholder="Alex Johnson"
                  className="mt-1.5 font-body"
                  style={{
                    backgroundColor: "oklch(0.13 0.005 260)",
                    borderColor: "oklch(0.28 0.01 260)",
                    color: "white",
                  }}
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-email"
                  className="font-heading text-xs tracking-wider uppercase"
                  style={{ color: "oklch(0.6 0.01 260)" }}
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                  placeholder="alex@example.com"
                  className="mt-1.5 font-body"
                  style={{
                    backgroundColor: "oklch(0.13 0.005 260)",
                    borderColor: "oklch(0.28 0.01 260)",
                    color: "white",
                  }}
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-message"
                  className="font-heading text-xs tracking-wider uppercase"
                  style={{ color: "oklch(0.6 0.01 260)" }}
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  required
                  placeholder="How can we help you?"
                  rows={4}
                  className="mt-1.5 font-body resize-none"
                  style={{
                    backgroundColor: "oklch(0.13 0.005 260)",
                    borderColor: "oklch(0.28 0.01 260)",
                    color: "white",
                  }}
                  data-ocid="contact.textarea"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 font-heading font-bold text-sm tracking-widest uppercase text-white flex items-center justify-center gap-2"
                style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
                data-ocid="contact.submit_button"
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {sending ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
