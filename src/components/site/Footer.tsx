import { Link } from "@tanstack/react-router";
import { Mail, Phone, Globe, Linkedin, Twitter, Github } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/60 bg-surface/40">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-md text-sm text-muted-foreground leading-relaxed">
              Nanbix Technology builds premium software, ERP & SaaS platforms for forward-thinking
              businesses. We help startups and enterprises ship faster, scale further, and stand out.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass hover:bg-surface-elevated transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Company</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {[
                ["/about", "About"],
                ["/services", "Services"],
                ["/product", "Campus360"],
                ["/portfolio", "Portfolio"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-foreground transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><a href="tel:+917010276064" className="hover:text-foreground transition-colors">+91 7010276064</a></li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><a href="mailto:nanbixtech@gmail.com" className="hover:text-foreground transition-colors">nanbixtech@gmail.com</a></li>
              <li className="flex items-center gap-2"><Globe className="h-4 w-4 text-primary" /><a href="https://nanbixtech.com" className="hover:text-foreground transition-colors">nanbixtech.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Nanbix Technology. All rights reserved.</p>
          <p>Crafted with precision in India.</p>
        </div>
      </div>
    </footer>
  );
}
