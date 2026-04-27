import {
  Globe2, Code2, Database, Cloud, Smartphone, Palette, Layers, Server,
} from "lucide-react";

export const services = [
  {
    icon: Globe2,
    title: "Website Development",
    desc: "High-converting business sites, portfolios, e-commerce, landing pages and custom web apps built for speed and SEO.",
    items: ["Business Websites", "Portfolio Sites", "E-commerce", "Landing Pages", "Custom Web Apps"],
  },
  {
    icon: Code2,
    title: "Software Development",
    desc: "Tailored business software — CRMs, billing systems, desktop apps and automation that streamline your operations.",
    items: ["Custom Business Software", "CRM Systems", "Billing Systems", "Desktop Apps", "Automation Software"],
  },
  {
    icon: Database,
    title: "ERP Development",
    desc: "End-to-end ERP solutions for schools, colleges, hospitals, companies and inventory — modular, secure, scalable.",
    items: ["School ERP", "College ERP", "Hospital ERP", "Company ERP", "Inventory ERP"],
  },
  {
    icon: Layers,
    title: "SaaS Development",
    desc: "Multi-tenant SaaS platforms with subscriptions, admin dashboards and cloud-native architecture.",
    items: ["Subscription Platforms", "Multi-tenant SaaS", "Admin Dashboards", "Cloud Platforms"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform apps with delightful UX — Android, iOS and Flutter built to scale.",
    items: ["Android Apps", "iOS Apps", "Flutter Apps"],
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "Investor-grade UI systems for dashboards, mobile apps and SaaS — pixel-perfect and conversion-focused.",
    items: ["Admin Dashboards", "Mobile App UI", "SaaS UI Systems", "Modern Business UI"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "AWS, Docker, Kubernetes & CI/CD pipelines — ship faster with reliable, automated infrastructure.",
    items: ["AWS Deployment", "VPS Hosting", "Docker", "CI/CD Pipelines", "Kubernetes"],
  },
  {
    icon: Server,
    title: "API & Integrations",
    desc: "REST & GraphQL APIs, third-party integrations and secure backend systems engineered for scale.",
    items: ["REST & GraphQL", "Payment Gateways", "Third-party APIs", "Secure Backends"],
  },
] as const;

export const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Flutter",
  "PostgreSQL", "MongoDB", "AWS", "Docker", "Kubernetes", "Tailwind CSS",
];
