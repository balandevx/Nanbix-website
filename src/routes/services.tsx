import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageSquare, Calculator } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";
import { ServiceCard } from "@/components/site/ServiceCard";
import { services } from "@/lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Web, Software, ERP, SaaS, Mobile, Cloud | Nanbix" },
      { name: "description", content: "Explore Nanbix Technology services — website development, custom software, ERP, SaaS, mobile apps, UI/UX design and cloud DevOps." },
      { property: "og:title", content: "Services — Nanbix Technology" },
      { property: "og:description", content: "Web, software, ERP, SaaS, mobile, UI/UX and cloud — built for scale." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <Section>
        <SectionHeader
          eyebrow="Our services"
          title={<>End-to-end <span className="text-gradient">software services.</span></>}
          description="Eight focused capabilities. One accountable team. From discovery and design to engineering, deployment and growth."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Process" title={<>How we <span className="text-gradient">work.</span></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", t: "Discover", d: "We understand your goals, users and constraints." },
            { step: "02", t: "Design", d: "Wireframes, prototypes and a polished UI system." },
            { step: "03", t: "Develop", d: "Clean, scalable code with weekly demos." },
            { step: "04", t: "Deploy & grow", d: "Cloud deployment, monitoring and ongoing support." },
          ].map((p) => (
            <div key={p.step} className="relative rounded-2xl border border-border bg-surface/50 p-6">
              <div className="font-display text-4xl font-bold text-gradient opacity-80">{p.step}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 sm:p-14 shadow-elegant">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-foreground leading-tight">
                Not sure where to start?
              </h2>
              <p className="mt-3 text-brand-foreground/85">
                Get a free 30-minute consultation or a no-obligation pricing estimate tailored to your project.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground">
                <MessageSquare className="h-4 w-4" /> Free consultation
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-brand-foreground/30 bg-brand-foreground/10 px-6 py-3 text-sm font-semibold text-brand-foreground backdrop-blur">
                <Calculator className="h-4 w-4" /> Get pricing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
