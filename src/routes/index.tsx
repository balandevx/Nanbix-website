import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Sparkles, ShieldCheck, Zap, Rocket, Users, Star,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import campusImg from "@/assets/campus360.jpg";
import { Section, SectionHeader } from "@/components/site/Section";
import { ServiceCard } from "@/components/site/ServiceCard";
import { services, techStack } from "@/lib/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nanbix Technology — Premium Software, ERP & SaaS Development" },
      {
        name: "description",
        content:
          "Premium IT services & software development. Websites, custom software, ERP, SaaS, mobile apps, UI/UX and cloud — engineered for growth.",
      },
      { property: "og:title", content: "Nanbix Technology — Premium Software & SaaS Development" },
      { property: "og:description", content: "Build, scale and stand out with Nanbix Technology." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" className="h-full w-full object-cover opacity-50" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute inset-0 grid-pattern opacity-30" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Building India's next premium software brand
            </span>
            <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Premium software,{" "}
              <span className="text-gradient">engineered for scale.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Nanbix Technology is an IT & software studio building world-class websites, ERP and
              SaaS platforms for startups and enterprises that refuse to look ordinary.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow hover:shadow-elegant transition-all"
              >
                Start your project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/product"
                className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3 text-sm font-semibold hover:bg-surface-elevated transition-colors"
              >
                Explore Campus360
              </Link>
            </div>
            <div className="mt-14 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
              {[
                ["50+", "Projects Shipped"],
                ["20+", "Happy Clients"],
                ["99.9%", "Uptime SLA"],
              ].map(([k, v]) => (
                <div key={k} className="text-center">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">{k}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <Section>
        <SectionHeader
          eyebrow="Who we are"
          title={<>A startup obsessed with <span className="text-gradient">craft & speed.</span></>}
          description="We partner with founders and decision-makers to design, build and ship software that earns trust on day one. From idea to production — one focused team, end-to-end."
        />
      </Section>

      {/* SERVICES */}
      <Section className="pt-0">
        <SectionHeader
          eyebrow="What we do"
          title={<>Everything you need to <span className="text-gradient">launch & scale.</span></>}
          description="Eight focused capabilities. One accountable team. Delivered with the rigor of a top-tier product studio."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* WHY US */}
      <Section>
        <SectionHeader
          eyebrow="Why Nanbix"
          title={<>Built for founders. <span className="text-gradient">Trusted by enterprises.</span></>}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Rocket, title: "Startup speed", desc: "Ship fast without cutting corners. Weekly demos, transparent progress." },
            { icon: ShieldCheck, title: "Enterprise quality", desc: "Security, scalability and accessibility baked in from line one." },
            { icon: Zap, title: "Modern stack", desc: "React, Next.js, TypeScript, Node, Cloud — battle-tested defaults." },
            { icon: Users, title: "Long-term partner", desc: "We stay after launch — improvements, support and growth." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-surface/50 p-6 hover:bg-surface-elevated transition-colors"
            >
              <f.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* FEATURED PRODUCT */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-card p-8 sm:p-14">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
                Featured Product
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Nanbix <span className="text-gradient">Campus360</span>
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                A smart, multi-tenant School Management ERP SaaS — admissions to alumni, attendance
                to analytics. One cloud platform for the entire institution.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
                {["Multi-School", "Student & Staff", "Fees & Transport", "Hostel & Exams", "Parent Portal", "Mobile App"].map((m) => (
                  <li key={m} className="flex items-center gap-2 text-foreground/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {m}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/product" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-glow">
                  Explore Campus360 <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border glass px-5 py-2.5 text-sm font-semibold">
                  Request demo
                </Link>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img src={campusImg} alt="Nanbix Campus360 dashboard" loading="lazy" width={1600} height={1200} className="rounded-2xl border border-border shadow-elegant" />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* TECH STACK */}
      <Section>
        <SectionHeader eyebrow="Technology" title={<>Modern stack. <span className="text-gradient">Production-grade.</span></>} />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {techStack.map((t) => (
            <span key={t} className="rounded-full border border-border bg-surface/60 px-4 py-2 text-sm font-medium hover:bg-surface-elevated hover:border-primary/40 transition-colors">
              {t}
            </span>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section>
        <SectionHeader eyebrow="Testimonials" title={<>Loved by <span className="text-gradient">founders & teams.</span></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { name: "Karthik R.", role: "Founder, EduPro", quote: "Nanbix shipped our SaaS faster than any agency we've worked with. The UI is investor-grade." },
            { name: "Priya S.", role: "Director, GreenLeaf School", quote: "Campus360 transformed our daily operations. Fees, attendance, parents — everything is one tap away." },
            { name: "Arjun M.", role: "CTO, RetailKart", quote: "Their team thinks like product owners. Clean code, clean design, zero drama." },
          ].map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-gradient-card p-7 shadow-card"
            >
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.quote}"</blockquote>
              <figcaption className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 sm:p-16 text-center shadow-elegant">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-brand-foreground leading-tight">
              Have an idea? Let's build it.
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-brand-foreground/85">
              Free 30-minute consultation. No commitment. Walk away with a clearer plan either way.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground hover:scale-[1.02] transition-transform">
                Book free consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="https://wa.me/917010276064" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brand-foreground/30 bg-brand-foreground/10 px-6 py-3 text-sm font-semibold text-brand-foreground backdrop-blur hover:bg-brand-foreground/20 transition-colors">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
