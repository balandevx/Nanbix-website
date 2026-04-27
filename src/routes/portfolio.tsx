import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Selected Work | Nanbix Technology" },
      { name: "description", content: "Selected projects, client work, UI previews and case studies from Nanbix Technology." },
      { property: "og:title", content: "Portfolio — Nanbix Technology" },
      { property: "og:description", content: "Selected work, case studies and UI previews." },
    ],
  }),
  component: PortfolioPage,
});

const projects = [
  { title: "Campus360 SaaS", category: "ERP / SaaS", desc: "Multi-tenant school management platform.", color: "from-[oklch(0.55_0.2_255)] to-[oklch(0.78_0.17_220)]" },
  { title: "RetailKart CRM", category: "Custom Software", desc: "Sales pipeline & billing for retail chains.", color: "from-[oklch(0.6_0.2_30)] to-[oklch(0.78_0.17_60)]" },
  { title: "MediTrack Hospital", category: "ERP", desc: "Patient records, billing and pharmacy module.", color: "from-[oklch(0.55_0.2_160)] to-[oklch(0.78_0.17_180)]" },
  { title: "EduPro LMS", category: "SaaS", desc: "Learning management for online academies.", color: "from-[oklch(0.55_0.2_300)] to-[oklch(0.78_0.17_330)]" },
  { title: "GreenLeaf Web", category: "Website", desc: "High-converting business website.", color: "from-[oklch(0.55_0.2_140)] to-[oklch(0.78_0.17_170)]" },
  { title: "QuickBill App", category: "Mobile App", desc: "Flutter app for invoicing on the go.", color: "from-[oklch(0.55_0.2_240)] to-[oklch(0.78_0.17_270)]" },
];

function PortfolioPage() {
  return (
    <>
      <Section>
        <SectionHeader
          eyebrow="Portfolio"
          title={<>Work that <span className="text-gradient">earns trust.</span></>}
          description="A selection of products, platforms and websites we've designed and shipped for ambitious teams."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-border bg-surface/40 shadow-card hover:shadow-elegant transition-shadow"
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${p.color}`}>
                <div className="absolute inset-0 grid-pattern opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="font-display text-5xl font-bold text-white/90 mix-blend-overlay">
                    {p.title.split(" ")[0]}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">{p.category}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl border border-border bg-gradient-card p-10 sm:p-14 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Your project could be <span className="text-gradient">next.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Tell us what you're building. We'll respond within one business day.
          </p>
          <div className="mt-8">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow">
              Start a conversation
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
