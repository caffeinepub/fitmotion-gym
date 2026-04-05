import { Input } from "@/components/ui/input";
import { Loader2, Zap } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { toast } from "sonner";
import { useBackendMutations } from "../hooks/useBackendMutations";

const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Exercise Library", href: "#exercises" },
      { label: "Workout Categories", href: "#categories" },
      { label: "Memberships", href: "#memberships" },
      { label: "Our Trainers", href: "#trainers" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cancellation Policy", href: "#cancellation" },
    ],
  },
];

const socialLinks = [
  { Icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: SiX, href: "https://x.com", label: "X / Twitter" },
  { Icon: SiFacebook, href: "https://facebook.com", label: "Facebook" },
  { Icon: SiYoutube, href: "https://youtube.com", label: "YouTube" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const { addSubscriber, subscribing } = useBackendMutations();

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const ok = await addSubscriber(email);
    if (ok) {
      toast.success("You're subscribed! Check your inbox for updates.");
      setEmail("");
    } else {
      toast.error("Subscription failed. Please try again.");
    }
  }

  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "oklch(0.10 0.005 260)" }}>
      <div className="h-1" style={{ backgroundColor: "oklch(0.65 0.18 45)" }} />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand block */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
              >
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-lg tracking-wider text-white">
                FITMOTION
              </span>
            </div>
            <p
              className="font-body text-sm leading-relaxed mb-6"
              style={{ color: "oklch(0.55 0.01 260)" }}
            >
              Science-backed fitness for every level. Transform your body,
              elevate your mind, and build the life you deserve.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border transition-all duration-200 hover:border-orange-400"
                  style={{
                    borderColor: "oklch(0.28 0.01 260)",
                    color: "oklch(0.55 0.01 260)",
                  }}
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4
                className="font-heading font-bold text-sm tracking-widest uppercase mb-5"
                style={{ color: "white" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm transition-colors duration-200 hover:text-white"
                      style={{ color: "oklch(0.55 0.01 260)" }}
                      data-ocid="footer.link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4
              className="font-heading font-bold text-sm tracking-widest uppercase mb-5"
              style={{ color: "white" }}
            >
              Newsletter
            </h4>
            <p
              className="font-body text-sm mb-4 leading-relaxed"
              style={{ color: "oklch(0.55 0.01 260)" }}
            >
              Get workout tips, nutrition advice, and member-exclusive deals
              every week.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-0">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="flex-1 font-body text-sm rounded-none border-r-0"
                style={{
                  backgroundColor: "oklch(0.17 0.008 260)",
                  borderColor: "oklch(0.28 0.01 260)",
                  color: "white",
                }}
                data-ocid="footer.input"
              />
              <button
                type="submit"
                disabled={subscribing}
                className="px-4 flex-shrink-0 text-white flex items-center"
                style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
                data-ocid="footer.submit_button"
              >
                {subscribing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <span className="font-heading text-xs tracking-widest">
                    JOIN
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div
        className="border-t px-4 sm:px-6 py-4"
        style={{ borderColor: "oklch(0.2 0.01 260)" }}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            className="font-body text-xs"
            style={{ color: "oklch(0.45 0.01 260)" }}
          >
            &copy; {year} FitMotion. All rights reserved.
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "oklch(0.45 0.01 260)" }}
          >
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-200"
              style={{ color: "oklch(0.55 0.01 260)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
