import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Target, Eye, Heart, Compass } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Nanbix Technology" },
      { name: "description", content: "Our story, mission and the values driving Nanbix Technology — a startup building premium software, ERP and SaaS platforms." },
      { property: "og:title", content: "About Nanbix Technology" },
      { property: "og:description", content: "Startup building premium software, ERP and SaaS." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section>
        <SectionHeader
          eyebrow="About us"
          title={<>Crafting software that <span className="text-gradient">moves businesses forward.</span></>}
          description="Nanbix Technology was founded with one belief — that growing businesses in India deserve software that looks and works as good as the world's best."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-medium uppercase tracking-wider text-primary">Our story</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight">
              From a small idea to a focused product studio.
            </h2>
            <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
              <p>Nanbix Technology started as a simple promise — build software that founders are proud to demo and clients trust to run their business on.</p>
              <p>Today we are a tight-knit team of designers and engineers shipping websites, custom software, ERP systems and SaaS platforms across industries — with a relentless focus on quality, speed and outcomes.</p>
              <p>We don't chase trends. We chase craft.</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-square rounded-3xl bg-gradient-card border border-border p-10 grid-pattern overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-hero opacity-60" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex gap-3">
                <div className="h-3 w-3 rounded-full bg-destructive/70" />
                <div className="h-3 w-3 rounded-full bg-accent/70" />
                <div className="h-3 w-3 rounded-full bg-primary/70" />
              </div>
              <div>
                <div className="text-6xl sm:text-8xl font-display font-bold text-gradient leading-none">N.</div>
                <div className="mt-3 text-sm text-muted-foreground">Build. Ship. Scale.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", desc: "Empower businesses with premium, future-ready software — built to delight users and drive measurable growth." },
            { icon: Eye, title: "Our Vision", desc: "Become India's most trusted product studio — known for craft, speed and the ambition we bring to every build." },
          ].map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-gradient-card p-8"
            >
              <b.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-display text-2xl font-semibold">{b.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="What we stand for" title={<>Core <span className="text-gradient">values.</span></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Heart, t: "Craft", d: "Pixel-perfect details, clean code, no shortcuts." },
            { icon: Compass, t: "Clarity", d: "Honest timelines, transparent process." },
            { icon: Target, t: "Outcomes", d: "We measure success in your business metrics." },
            { icon: Eye, t: "Long view", d: "We design today for tomorrow's scale." },
          ].map((v, i) => (
            <motion.div
              key={v.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-surface/50 p-6 hover:border-primary/40 transition-colors"
            >
              <v.icon className="h-6 w-6 text-accent" />
              <h4 className="mt-4 font-display text-lg font-semibold">{v.t}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Why us" title={<>Why teams choose <span className="text-gradient">Nanbix.</span></>} />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            "End-to-end ownership — design, build, deploy.",
            "Modern stack: React, Next.js, TypeScript, Node, Cloud.",
            "Investor-ready UI for SaaS and ERP products.",
            "Transparent communication and weekly demos.",
            "Post-launch support, scale and growth partnership.",
            "Fixed-scope or retainer engagements that fit your stage.",
          ].map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface/40 p-5"
            >
              <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-brand-foreground">
                {i + 1}
              </span>
              <p className="text-sm text-foreground/90">{p}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow">
            Work with us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
