import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Building2, GraduationCap, Users, Wallet, Bus, Hotel,
  MessageCircle, BarChart3, BookOpen, Smartphone, Cloud, Shield,
} from "lucide-react";
import campusImg from "@/assets/campus360.jpg";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Nanbix Campus360 — Smart School ERP & SaaS Platform" },
      { name: "description", content: "Campus360 by Nanbix — multi-tenant School Management ERP SaaS with student, staff, attendance, fees, transport, hostel, parent portal & analytics." },
      { property: "og:title", content: "Nanbix Campus360 — Smart School ERP SaaS" },
      { property: "og:description", content: "All-in-one cloud ERP for modern schools and institutions." },
      { property: "og:image", content: campusImg },
      { name: "twitter:image", content: campusImg },
    ],
  }),
  component: ProductPage,
});

const modules = [
  { icon: Shield, t: "Super Admin Panel", d: "Centralized control for owners and operators." },
  { icon: Building2, t: "Multi-School Management", d: "Run multiple campuses from one platform." },
  { icon: GraduationCap, t: "Student Management", d: "Admission to alumni — full student lifecycle." },
  { icon: Users, t: "Staff Management", d: "HR, payroll, roles and permissions." },
  { icon: BarChart3, t: "Attendance System", d: "Biometric, RFID or manual — auto reports." },
  { icon: Wallet, t: "Fee Management", d: "Invoicing, online payments and reminders." },
  { icon: Bus, t: "Transport Module", d: "Routes, GPS tracking and parent alerts." },
  { icon: Hotel, t: "Hostel Management", d: "Rooms, allocations, mess and visitors." },
  { icon: MessageCircle, t: "Parent Portal", d: "Real-time updates, fees and progress." },
  { icon: Smartphone, t: "Mobile App Integration", d: "Native apps for staff, students, parents." },
  { icon: BarChart3, t: "Analytics Dashboard", d: "Live insights for principals and trustees." },
  { icon: BookOpen, t: "Exam System", d: "Marks entry, grading, report cards." },
  { icon: MessageCircle, t: "Communication", d: "SMS, email and in-app announcements." },
  { icon: Cloud, t: "Cloud SaaS Architecture", d: "Multi-tenant, secure, infinitely scalable." },
];

function ProductPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
              Featured Product
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-bold leading-tight">
              Nanbix <span className="text-gradient">Campus360</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              The smart, cloud-based School Management ERP SaaS — built for modern institutions
              that want to operate with the elegance of a tech company.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow">
                Request a demo <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="https://wa.me/917010276064" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3 text-sm font-semibold">
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
            <div className="absolute inset-0 bg-gradient-brand opacity-30 blur-3xl" />
            <img src={campusImg} alt="Campus360 dashboard preview" width={1600} height={1200} className="relative rounded-2xl border border-border shadow-elegant" />
          </motion.div>
        </div>
      </Section>

      {/* Overview */}
      <Section>
        <SectionHeader
          eyebrow="Overview"
          title={<>One platform. <span className="text-gradient">Every school workflow.</span></>}
          description="Campus360 unifies admissions, academics, finance, transport, hostels and parent communication into one cloud-native SaaS — accessible anywhere, scalable to thousands of users."
        />
      </Section>

      {/* Modules grid */}
      <Section className="pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {modules.map((m, i) => (
            <motion.div
              key={m.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
              className="group rounded-xl border border-border bg-surface/40 p-5 hover:border-primary/40 hover:bg-surface-elevated transition-all"
            >
              <m.icon className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
              <h3 className="mt-3 font-display text-base font-semibold">{m.t}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{m.d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Multi-school architecture */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">Architecture</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight">
              True multi-tenant <span className="text-gradient">SaaS architecture.</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Each institution gets isolated data, custom branding and role-based access — all
              served from one secure, cloud-native platform with 99.9% uptime.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Per-school data isolation & branding",
                "Subscription billing & plan management",
                "Role-based access (Admin, Staff, Parent, Student)",
                "Mobile-first PWA + native apps",
                "Auto backups, audit logs & GDPR-ready",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" /> {p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-gradient-card p-10 grid-pattern">
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-surface-elevated border border-border flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
              ))}
            </div>
            <div className="mt-6 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <div className="mt-6 mx-auto max-w-xs rounded-xl bg-gradient-brand p-5 text-center text-brand-foreground shadow-glow">
              <Cloud className="h-7 w-7 mx-auto" />
              <div className="mt-2 font-display font-semibold">Campus360 Cloud Core</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section>
        <SectionHeader eyebrow="Benefits" title={<>Why schools <span className="text-gradient">choose Campus360.</span></>} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Save 40+ hours/month", "Automate fees, attendance and reports."],
            ["Delight parents", "Real-time updates, transparency and trust."],
            ["Scale effortlessly", "From 100 to 100,000 students — no rewrites."],
            ["One source of truth", "All school data in one secure cloud."],
            ["Insightful analytics", "Make data-driven academic & financial decisions."],
            ["No more spreadsheets", "Replace 10+ tools with one premium platform."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-border bg-surface/40 p-6">
              <h3 className="font-display text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Demo CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 sm:p-14 text-center shadow-elegant">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-foreground">See Campus360 in action.</h2>
            <p className="mt-3 text-brand-foreground/85 max-w-xl mx-auto">Book a personalized demo with our team. We'll show you exactly how Campus360 fits your institution.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground">
                Request demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
