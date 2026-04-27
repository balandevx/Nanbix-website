import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Globe, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Section, SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Nanbix Technology | Free Consultation" },
      { name: "description", content: "Contact Nanbix Technology. Free consultation, project quotes and WhatsApp support. Email nanbixtech@gmail.com or call +91 7010276064." },
      { property: "og:title", content: "Contact Nanbix Technology" },
      { property: "og:description", content: "Get in touch — free consultation and project quotes." },
    ],
  }),
  component: ContactPage,
});

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  service: z.string().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a bit more (10+ chars)").max(1000),
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    // Send the inquiry to nanbixtech@gmail.com via the user's mail client
    const subject = encodeURIComponent(
      `New inquiry from ${parsed.data.name}${parsed.data.service ? ` — ${parsed.data.service}` : ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone || "-"}\nService: ${parsed.data.service || "-"}\n\nMessage:\n${parsed.data.message}`,
    );
    window.location.href = `mailto:nanbixtech@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <Section>
        <SectionHeader
          eyebrow="Contact"
          title={<>Let's build something <span className="text-gradient">remarkable.</span></>}
          description="Free consultation. Honest advice. We'll respond within one business day."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: Phone, label: "Phone", value: "+91 7010276064", href: "tel:+917010276064" },
              { icon: Mail, label: "Email", value: "nanbixtech@gmail.com", href: "mailto:nanbixtech@gmail.com" },
              { icon: Globe, label: "Website", value: "nanbixtech.com", href: "https://nanbixtech.com" },
              { icon: MessageCircle, label: "WhatsApp", value: "Chat with us instantly", href: "https://wa.me/917010276064" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-border bg-gradient-card p-5 hover:border-primary/40 transition-colors"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-brand-foreground shadow-glow">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="mt-0.5 font-medium group-hover:text-primary transition-colors">{c.value}</div>
                </div>
              </a>
            ))}
            <div className="rounded-2xl border border-border bg-surface/40 p-5">
              <div className="text-xs font-medium uppercase tracking-wider text-primary">Free consultation</div>
              <p className="mt-2 text-sm text-muted-foreground">30-minute call to align on goals, scope and timeline. No commitment.</p>
            </div>
          </motion.aside>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-border bg-gradient-card p-6 sm:p-10 shadow-card">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-14 w-14 text-accent mx-auto" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">Message sent.</h3>
                  <p className="mt-2 text-muted-foreground">We've opened your email client with the message addressed to <span className="text-foreground font-medium">nanbixtech@gmail.com</span> — hit send and we'll get back within a business day.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold text-primary hover:text-accent">Send another</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5" noValidate>
                  <h3 className="font-display text-2xl font-semibold">Tell us about your project</h3>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field name="name" label="Your name" placeholder="Jane Doe" error={errors.name} />
                    <Field name="email" type="email" label="Email" placeholder="you@company.com" error={errors.email} />
                    <Field name="phone" label="Phone (optional)" placeholder="+91 …" error={errors.phone} />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Service</label>
                      <select name="service" className="rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors">
                        {["Website", "Custom Software", "ERP", "SaaS Platform", "Mobile App", "UI/UX Design", "Cloud / DevOps", "Other"].map((s) => (
                          <option key={s} value={s} className="bg-background">{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Project details</label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="What are you building? Goals, timeline, anything we should know."
                      className="rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                      maxLength={1000}
                    />
                    {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-glow hover:shadow-elegant transition-all"
                  >
                    Send to nanbixtech@gmail.com
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}

function Field({
  name, label, type = "text", placeholder, error,
}: { name: string; label: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
