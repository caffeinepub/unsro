import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle,
  ChevronDown,
  Eye,
  Loader2,
  Lock,
  Menu,
  Radio,
  Shield,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useActor } from "./hooks/useActor";

const SERVICES = [
  {
    id: 1,
    icon: Eye,
    title: "Covert Investigation",
    description:
      "Deep-cover intelligence operations to expose criminal networks, gather evidence, and dismantle criminal enterprises from within.",
  },
  {
    id: 2,
    icon: Shield,
    title: "Threat Elimination",
    description:
      "Precision-targeted neutralization of credible threats through classified methods authorized at the highest levels of operation.",
  },
  {
    id: 3,
    icon: Lock,
    title: "VIP Protection",
    description:
      "Elite personal security protocols for high-value individuals operating in threat-elevated environments worldwide.",
  },
  {
    id: 4,
    icon: Radio,
    title: "Surveillance & Intel",
    description:
      "Advanced surveillance architecture and real-time intelligence gathering to maintain operational superiority over adversaries.",
  },
  {
    id: 5,
    icon: Briefcase,
    title: "Strategic Consultation",
    description:
      "Classified strategic advisory for governments, corporations, and private entities navigating high-risk operational theaters.",
  },
];

function FadeInSection({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const { actor } = useActor();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formState, setFormState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceInterest: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setFormState("loading");
    try {
      await actor.submitRegistration(
        formData.name,
        formData.email,
        formData.phone,
        formData.serviceInterest,
        formData.message,
      );
      setFormState("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceInterest: "",
        message: "",
      });
    } catch {
      setFormState("error");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_oklch(0_0_0/0.5)]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-3 group"
          >
            <img
              src="/assets/generated/unsro-logo-transparent.dim_400x400.png"
              alt="UNSRO"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-xl font-700 tracking-[0.15em] text-gold group-hover:glow-gold-text transition-all">
              UNSRO
            </span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {[
              { label: "Home", id: "hero", ocid: "nav.home.link" },
              { label: "About", id: "about", ocid: "nav.about.link" },
              { label: "Services", id: "services", ocid: "nav.services.link" },
              { label: "Register", id: "register", ocid: "nav.register.link" },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  data-ocid={item.ocid}
                  onClick={() => scrollTo(item.id)}
                  className="text-sm font-body tracking-[0.12em] uppercase text-muted-foreground hover:text-gold transition-colors duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
            >
              <ul className="px-6 py-6 flex flex-col gap-4">
                {[
                  { label: "Home", id: "hero" },
                  { label: "About", id: "about" },
                  { label: "Services", id: "services" },
                  { label: "Register", id: "register" },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className="text-sm tracking-[0.12em] uppercase text-muted-foreground hover:text-gold transition-colors w-full text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

        {/* Animated scan line */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
          <div className="w-full h-px bg-gold animate-scan-line" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-6"
          >
            <img
              src="/assets/generated/unsro-logo-transparent.dim_400x400.png"
              alt="UNSRO Emblem"
              className="h-24 w-24 md:h-32 md:w-32 object-contain mx-auto drop-shadow-[0_0_30px_oklch(0.72_0.12_75/0.6)]"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="text-xs md:text-sm tracking-[0.3em] uppercase text-gold mb-4 font-body"
          >
            Classified — Level Omega Clearance
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
          >
            <span className="text-foreground">Where Justice</span>
            <br />
            <span className="gold-gradient-text glow-gold-text">
              Has No Limit
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-cormorant text-xl"
          >
            UNSRO operates beyond the boundaries of conventional law enforcement
            — a shadow organization dedicated to the absolute elimination of
            crime at its deepest roots.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              data-ocid="hero.primary_button"
              onClick={() => scrollTo("register")}
              className="bg-gold text-background hover:bg-gold-light font-body tracking-[0.12em] uppercase text-sm px-8 py-6 h-auto animate-glow-pulse transition-all duration-300 group"
            >
              Request Access
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollTo("services")}
              className="border-gold/40 text-foreground hover:border-gold hover:bg-gold/10 font-body tracking-[0.12em] uppercase text-sm px-8 py-6 h-auto transition-all duration-300"
            >
              Our Services
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollTo("about")}
        >
          <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.5,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="text-gold h-5 w-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="relative py-32 px-6 overflow-hidden">
        {/* Decorative corner lines */}
        <div className="absolute top-0 left-0 w-48 h-48 border-l border-t border-gold/10" />
        <div className="absolute bottom-0 right-0 w-48 h-48 border-r border-b border-gold/10" />

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <p className="text-xs tracking-[0.25em] uppercase text-gold mb-4">
                Classified Dossier
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-8">
                Beyond Law.
                <br />
                <span className="gold-gradient-text">Beyond Shadow.</span>
              </h2>
              <div className="section-divider mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-6 font-cormorant text-lg">
                UNSRO — the Unified Network for Specialized Resolution
                Operations — was established under a classified mandate to
                address criminal networks that operate beyond the reach of
                conventional justice systems.
              </p>
              <p className="text-muted-foreground leading-relaxed font-cormorant text-lg">
                With operatives embedded across 47 countries, UNSRO employs
                intelligence-grade methods, covert operations, and precision
                execution to dismantle criminal enterprises at their very core —
                leaving no trace, no witnesses, and no loose ends.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <div className="relative">
                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "47+", label: "Nations Covered" },
                    { value: "12K+", label: "Cases Resolved" },
                    { value: "99.7%", label: "Success Rate" },
                    { value: "ZERO", label: "Trace Left" },
                  ].map((stat, i) => (
                    <FadeInSection key={stat.label} delay={0.1 * i}>
                      <div className="border border-border bg-card/50 p-6 backdrop-blur-sm hover:border-gold/30 transition-all duration-500 group">
                        <div className="font-display text-3xl font-bold gold-gradient-text mb-1 group-hover:glow-gold-text transition-all">
                          {stat.value}
                        </div>
                        <div className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                          {stat.label}
                        </div>
                      </div>
                    </FadeInSection>
                  ))}
                </div>

                {/* Decorative element */}
                <div className="absolute -top-4 -right-4 w-16 h-16 border border-gold/20 rotate-45" />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-auto max-w-2xl" />

      {/* ── SERVICES ── */}
      <section id="services" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeInSection className="text-center mb-20">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-4">
              Operational Capabilities
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Our <span className="gold-gradient-text">Services</span>
            </h2>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <FadeInSection key={service.id} delay={index * 0.1}>
                <div
                  data-ocid={`services.item.${service.id}`}
                  className="relative border border-border bg-card/30 backdrop-blur-sm p-8 group hover:border-gold/40 hover:bg-card/60 transition-all duration-500 cursor-default overflow-hidden"
                >
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-0 h-0 border-l-[24px] border-b-[24px] border-l-transparent border-b-gold/20 group-hover:border-b-gold/50 transition-all duration-500" />

                  {/* Icon */}
                  <div className="mb-6 relative">
                    <div className="w-14 h-14 border border-gold/20 group-hover:border-gold/60 flex items-center justify-center transition-all duration-500 group-hover:shadow-[0_0_20px_oklch(0.72_0.12_75/0.2)]">
                      <service.icon
                        className="h-6 w-6 text-gold"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed font-cormorant text-base">
                    {service.description}
                  </p>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-700" />
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider mx-auto max-w-2xl" />

      {/* ── LOCATION ── */}
      <section
        id="location"
        data-ocid="location.section"
        className="relative py-32 px-6 overflow-hidden"
      >
        {/* Background accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 border-r border-t border-gold/10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 border-l border-b border-gold/10" />

        <div className="max-w-6xl mx-auto">
          <FadeInSection className="text-center mb-16">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-4">
              Geographic Intelligence
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold relative inline-block">
              Operational <span className="gold-gradient-text">Base</span>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-px bg-gold" />
            </h2>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mt-20">
            {/* Map */}
            <FadeInSection delay={0.1}>
              <motion.div
                data-ocid="location.map_marker"
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative group"
              >
                <div className="relative border border-gold/25 p-1 shadow-[0_0_40px_oklch(0.72_0.12_75/0.15)] group-hover:shadow-[0_0_60px_oklch(0.72_0.12_75/0.25)] transition-all duration-700">
                  <img
                    src="/assets/generated/india-map-raipur.dim_900x1000.png"
                    alt="UNSRO Headquarters Location — Raipur, India"
                    className="w-full object-cover block"
                  />
                  {/* Scanline overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background/30 pointer-events-none" />
                </div>
                {/* Corner brackets */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-gold/70" />
                <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-gold/70" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-gold/70" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-gold/70" />
              </motion.div>
            </FadeInSection>

            {/* Location details */}
            <FadeInSection delay={0.3}>
              <div className="space-y-8">
                <div>
                  <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">
                    Headquarters — Classified
                  </p>
                  <h3 className="font-display text-6xl md:text-7xl font-bold leading-none mb-2">
                    Raipur
                  </h3>
                  <p className="text-xl text-muted-foreground font-cormorant tracking-wide">
                    Chhattisgarh, India
                  </p>
                </div>

                <div className="section-divider" />

                <p className="text-muted-foreground font-cormorant text-lg leading-relaxed">
                  Our central operations are rooted in the heart of India,
                  coordinating covert missions and intelligence networks across
                  the entire subcontinent — unseen, undetected, and unmatched.
                </p>

                <div className="section-divider" />

                {/* Coordinate block */}
                <div className="border border-border bg-card/30 p-5 backdrop-blur-sm space-y-3">
                  <p className="text-xs tracking-[0.2em] uppercase text-gold/70">
                    Grid Reference — Eyes Only
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Coordinates
                    </span>
                    <span className="font-display text-lg text-foreground tracking-wider">
                      21.2514° N, 81.6296° E
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Clearance
                    </span>
                    <span className="font-display text-lg gold-gradient-text tracking-wider">
                      Omega Level
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Status
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                      <span className="text-sm text-foreground tracking-wider">
                        Active
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ── REGISTRATION ── */}
      <section id="register" className="relative py-32 px-6">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent pointer-events-none" />

        <div className="max-w-3xl mx-auto relative">
          <FadeInSection className="text-center mb-16">
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-4">
              Restricted Access
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Request <span className="gold-gradient-text">Clearance</span>
            </h2>
            <p className="text-muted-foreground font-cormorant text-lg">
              All submissions are encrypted and reviewed by our operatives
              within 48 hours. Unauthorized access attempts are logged and
              prosecuted.
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="border border-border bg-card/40 backdrop-blur-md p-8 md:p-12 relative overflow-hidden">
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-gold/50" />
              <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-gold/50" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-gold/50" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-gold/50" />

              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    data-ocid="registration.success_state"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <CheckCircle
                      className="h-16 w-16 text-gold mx-auto mb-6"
                      strokeWidth={1}
                    />
                    <h3 className="font-display text-2xl font-semibold mb-3">
                      Request Received
                    </h3>
                    <p className="text-muted-foreground font-cormorant text-lg mb-8">
                      Your application has been encrypted and transmitted to our
                      operatives. Expect contact through secure channels within
                      48 hours.
                    </p>
                    <Button
                      onClick={() => setFormState("idle")}
                      variant="outline"
                      className="border-gold/40 hover:border-gold text-foreground hover:bg-gold/10 tracking-[0.1em] uppercase text-xs"
                    >
                      Submit Another Request
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                          Full Name
                        </Label>
                        <Input
                          data-ocid="registration.name.input"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          className="bg-background/50 border-border focus:border-gold/60 focus:ring-gold/20 placeholder:text-muted-foreground/40 h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                          Email Address
                        </Label>
                        <Input
                          data-ocid="registration.email.input"
                          type="email"
                          placeholder="Secure email address"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          className="bg-background/50 border-border focus:border-gold/60 focus:ring-gold/20 placeholder:text-muted-foreground/40 h-12"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                          Phone Number
                        </Label>
                        <Input
                          data-ocid="registration.phone.input"
                          type="tel"
                          placeholder="+1 (000) 000-0000"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          required
                          className="bg-background/50 border-border focus:border-gold/60 focus:ring-gold/20 placeholder:text-muted-foreground/40 h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                          Service Interest
                        </Label>
                        <Select
                          value={formData.serviceInterest}
                          onValueChange={(val) =>
                            setFormData({ ...formData, serviceInterest: val })
                          }
                          required
                        >
                          <SelectTrigger
                            data-ocid="registration.service.select"
                            className="bg-background/50 border-border focus:border-gold/60 h-12"
                          >
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-border">
                            {SERVICES.map((s) => (
                              <SelectItem key={s.id} value={s.title}>
                                {s.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                        Operational Brief
                      </Label>
                      <Textarea
                        data-ocid="registration.message.textarea"
                        placeholder="Describe your situation or inquiry in detail. All communications are encrypted and classified."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        rows={5}
                        className="bg-background/50 border-border focus:border-gold/60 focus:ring-gold/20 placeholder:text-muted-foreground/40 resize-none"
                      />
                    </div>

                    {formState === "error" && (
                      <motion.div
                        data-ocid="registration.error_state"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 text-destructive border border-destructive/30 bg-destructive/10 p-4"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <p className="text-sm">
                          Transmission failed. Please verify your information
                          and try again.
                        </p>
                      </motion.div>
                    )}

                    <Button
                      data-ocid="registration.submit_button"
                      type="submit"
                      disabled={formState === "loading"}
                      className="w-full bg-gold hover:bg-gold-light text-background font-body tracking-[0.15em] uppercase text-sm h-14 transition-all duration-300 disabled:opacity-50 group"
                    >
                      {formState === "loading" ? (
                        <>
                          <Loader2
                            data-ocid="registration.loading_state"
                            className="mr-2 h-4 w-4 animate-spin"
                          />
                          Encrypting Transmission...
                        </>
                      ) : (
                        <>
                          Submit Request for Clearance
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground/60 tracking-wide">
                      By submitting, you acknowledge this request is logged and
                      verified. False submissions are a prosecutable offense.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative border-t border-border py-16 px-6">
        <div className="section-divider mb-16" />
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-4">
              <img
                src="/assets/generated/unsro-logo-transparent.dim_400x400.png"
                alt="UNSRO"
                className="h-12 w-12 object-contain"
              />
              <div>
                <div className="font-display text-lg tracking-[0.2em] text-gold">
                  UNSRO
                </div>
                <div className="text-xs tracking-[0.15em] text-muted-foreground uppercase">
                  Unified Network for Specialized Resolution Operations
                </div>
              </div>
            </div>

            <div className="flex gap-8">
              {["Home", "About", "Services", "Register"].map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="section-divider mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground/60 tracking-wide">
              &copy; {new Date().getFullYear()} UNSRO. All operations
              classified. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/40">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold/60 hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
