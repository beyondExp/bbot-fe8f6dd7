import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  ArrowRight,
  BadgeCheck,
  Cpu,
  Factory,
  Gauge,
  Handshake,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

const navItems = [
  { href: "#features", label: "Features" },
  { href: "#solutions", label: "Solutions" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

function GridBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.12),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_75%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <div className="mb-3 flex items-center justify-center gap-2">
          <Badge variant="secondary" className="border border-border/60 bg-background/60">
            {eyebrow}
          </Badge>
        </div>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-pretty text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

export default function Page() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <GridBackdrop />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-lg border border-border/60 bg-gradient-to-br from-blue-500/15 via-emerald-500/10 to-transparent"
            >
              <Cpu className="h-5 w-5 text-foreground" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight">Beyond Robotics</p>
              <p className="text-xs text-muted-foreground">Industrial autonomy, deployed</p>
            </div>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link href="#pricing" aria-label="View pricing">
                Pricing
              </Link>
            </Button>
            <Button asChild>
              <Link href="#contact" aria-label="Request a demo">
                Request a demo <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <Badge className="bg-foreground text-background hover:bg-foreground/90">
                    New
                  </Badge>
                  <Badge variant="secondary" className="border border-border/60 bg-background/60">
                    ISO-aligned safety workflows
                  </Badge>
                  <Badge variant="secondary" className="border border-border/60 bg-background/60">
                    Edge AI + fleet ops
                  </Badge>
                </div>

                <h1
                  id="hero-title"
                  className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
                >
                  Robotics that ships.
                  <span className="block bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500 bg-clip-text text-transparent">
                    Autonomy that scales.
                  </span>
                </h1>
                <p className="mt-4 text-pretty text-lg text-muted-foreground">
                  Beyond Robotics builds industrial automation systems for warehouses,
                  factories, and field operations—designed for reliability, safety,
                  and measurable ROI.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button asChild size="lg" className="shadow-sm">
                    <Link href="#contact" aria-label="Request a demo">
                      Request a demo <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="#features" aria-label="Explore features">
                      Explore features
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  {["99.9% uptime", "< 6 weeks deploy", "24/7 monitoring"].map((t) => (
                    <div
                      key={t}
                      className="rounded-lg border border-border/60 bg-background/60 px-3 py-3 text-center"
                    >
                      <p className="text-sm font-medium">{t}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-blue-500/20 via-emerald-500/10 to-transparent blur-2xl" />
                <Card className="overflow-hidden border-border/60 bg-background/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-emerald-400" />
                      Live operations dashboard
                    </CardTitle>
                    <CardDescription>
                      Fleet health, safety events, and throughput—at a glance.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        {
                          label: "Throughput",
                          value: "+18%",
                          icon: Gauge,
                          hint: "per shift",
                        },
                        {
                          label: "Incidents",
                          value: "-42%",
                          icon: ShieldCheck,
                          hint: "near-miss",
                        },
                        {
                          label: "MTTR",
                          value: "12m",
                          icon: Wrench,
                          hint: "avg",
                        },
                        {
                          label: "Utilization",
                          value: "86%",
                          icon: Factory,
                          hint: "fleet",
                        },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl border border-border/60 bg-background/70 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">{kpi.label}</p>
                            <kpi.icon className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <p className="mt-2 text-2xl font-semibold tracking-tight">
                            {kpi.value}
                            <span className="ml-2 text-sm font-normal text-muted-foreground">
                              {kpi.hint}
                            </span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between gap-3 border-t border-border/60 bg-background/40">
                    <p className="text-sm text-muted-foreground">
                      SOC2-ready telemetry and audit trails.
                    </p>
                    <Button variant="secondary" size="sm" className="border border-border/60">
                      View sample
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Logos */}
        <section aria-label="Trusted by" className="border-y border-border/60 bg-background/40">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <p className="text-center text-sm text-muted-foreground">
              Trusted by teams modernizing operations
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-center sm:grid-cols-3 lg:grid-cols-6">
              {[
                "Northline Logistics",
                "Apex Manufacturing",
                "Helios Energy",
                "MetroFulfill",
                "IronWorks",
                "Skyport",
              ].map((name) => (
                <div
                  key={name}
                  className="rounded-lg border border-border/60 bg-background/60 px-3 py-3 text-xs font-medium text-muted-foreground"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="Platform"
              title="From perception to production"
              description="A full-stack robotics platform: edge autonomy, safety tooling, and fleet operations—built for industrial environments."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Edge autonomy",
                  desc: "Low-latency perception and planning with on-device fail-safes.",
                  icon: Cpu,
                },
                {
                  title: "Safety by design",
                  desc: "Configurable zones, speed limits, and event logging aligned to standards.",
                  icon: ShieldCheck,
                },
                {
                  title: "Rapid deployment",
                  desc: "Site mapping, calibration, and workflows that go live in weeks—not quarters.",
                  icon: Gauge,
                },
                {
                  title: "Serviceability",
                  desc: "Modular hardware and remote diagnostics to minimize downtime.",
                  icon: Wrench,
                },
                {
                  title: "Operator-friendly",
                  desc: "Clear UI, guided recovery, and training materials for shift teams.",
                  icon: BadgeCheck,
                },
                {
                  title: "Partner ecosystem",
                  desc: "Integrations with WMS/MES, sensors, and industrial networks.",
                  icon: Handshake,
                },
              ].map((f) => (
                <Card key={f.title} className="border-border/60 bg-background/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <span className="grid size-9 place-items-center rounded-lg border border-border/60 bg-background/70">
                        <f.icon className="h-4 w-4" />
                      </span>
                      {f.title}
                    </CardTitle>
                    <CardDescription>{f.desc}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions / Use cases */}
        <section id="solutions" aria-labelledby="solutions-title" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <div className="rounded-2xl border border-border/60 bg-background/60 p-6 sm:p-10">
              <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
                <div>
                  <h2 id="solutions-title" className="text-3xl font-semibold tracking-tight">
                    Solutions for real operations
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    Deploy autonomy where it matters: repetitive movement, heavy loads,
                    and safety-critical workflows.
                  </p>

                  <div className="mt-6 grid gap-4">
                    {[
                      {
                        title: "Warehouse material movement",
                        desc: "Autonomous carts and tuggers for pick/pack, replenishment, and line feeding.",
                      },
                      {
                        title: "Factory intralogistics",
                        desc: "Move WIP between cells with dynamic routing and safety zones.",
                      },
                      {
                        title: "Yard & outdoor operations",
                        desc: "Ruggedized navigation for mixed terrain and changing conditions.",
                      },
                    ].map((u) => (
                      <div key={u.title} className="flex gap-3">
                        <div
                          aria-hidden="true"
                          className="mt-1 size-2 rounded-full bg-emerald-400"
                        />
                        <div>
                          <p className="font-medium">{u.title}</p>
                          <p className="text-sm text-muted-foreground">{u.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>How do you handle safety certification?</AccordionTrigger>
                      <AccordionContent>
                        We provide safety documentation, configurable safety zones, and
                        audit-ready event logs. We partner with your EHS team and
                        integrators to align with applicable standards.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>What does deployment look like?</AccordionTrigger>
                      <AccordionContent>
                        Typical deployments include site survey, mapping, pilot lane,
                        operator training, and phased rollout. Most sites go live in
                        under 6 weeks.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger>Do you integrate with WMS/MES?</AccordionTrigger>
                      <AccordionContent>
                        Yes—via APIs and common industrial protocols. We can integrate
                        task dispatch, inventory events, and reporting into your
                        existing systems.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <div className="mt-6 rounded-xl border border-border/60 bg-background/70 p-5">
                    <p className="text-sm font-medium">Deployment checklist</p>
                    <Separator className="my-3" />
                    <ul className="grid gap-2 text-sm text-muted-foreground">
                      {[
                        "Site survey & safety review",
                        "Network + telemetry setup",
                        "Pilot lane + KPI baseline",
                        "Operator training & handoff",
                      ].map((i) => (
                        <li key={i} className="flex items-start gap-2">
                          <BadgeCheck className="mt-0.5 h-4 w-4 text-emerald-400" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section aria-label="Key results" className="border-y border-border/60 bg-background/40">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { value: "18%", label: "Throughput lift" },
                { value: "42%", label: "Fewer near-misses" },
                { value: "6w", label: "Typical go-live" },
                { value: "24/7", label: "Fleet monitoring" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border/60 bg-background/60 p-6 text-center"
                >
                  <p className="text-3xl font-semibold tracking-tight">{s.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section aria-labelledby="testimonials-title">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="Customers"
              title="Built with operators in mind"
              description="Teams choose Beyond Robotics for reliability, transparency, and a deployment process that respects the realities of the floor."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {[
                {
                  quote:
                    "We hit our throughput targets in the first month. The dashboard made it easy to coach the team and keep the fleet healthy.",
                  name: "Maya Chen",
                  role: "Ops Director, Northline Logistics",
                },
                {
                  quote:
                    "Safety was non-negotiable. Beyond Robotics brought a clear process and documentation that our EHS team trusted.",
                  name: "Jordan Patel",
                  role: "EHS Lead, Apex Manufacturing",
                },
                {
                  quote:
                    "The robots recover gracefully and the support is proactive. Downtime dropped dramatically compared to our previous vendor.",
                  name: "Elena Ruiz",
                  role: "Plant Manager, IronWorks",
                },
              ].map((t) => (
                <Card key={t.name} className="border-border/60 bg-background/60">
                  <CardHeader>
                    <CardTitle className="text-base">{t.name}</CardTitle>
                    <CardDescription>{t.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">“{t.quote}”</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <SectionHeading
              eyebrow="Pricing"
              title="Start small. Scale confidently."
              description="Simple plans for pilots and production rollouts. Hardware reminders are illustrative—final pricing depends on site requirements."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {[
                {
                  name: "Pilot",
                  price: "$4,500",
                  unit: "/mo",
                  desc: "Validate ROI with a small fleet and guided deployment.",
                  highlights: [
                    "Up to 3 robots",
                    "Site mapping + training",
                    "Standard support",
                    "KPI reporting",
                  ],
                  cta: "Start a pilot",
                  featured: false,
                },
                {
                  name: "Production",
                  price: "$12,000",
                  unit: "/mo",
                  desc: "Full fleet operations with safety tooling and integrations.",
                  highlights: [
                    "Up to 12 robots",
                    "WMS/MES integration",
                    "24/7 monitoring",
                    "Safety event workflows",
                  ],
                  cta: "Talk to sales",
                  featured: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  unit: "",
                  desc: "Multi-site rollouts, custom hardware, and SLAs.",
                  highlights: [
                    "Unlimited robots",
                    "Multi-site analytics",
                    "Dedicated success team",
                    "Custom SLAs",
                  ],
                  cta: "Request proposal",
                  featured: false,
                },
              ].map((p) => (
                <Card
                  key={p.name}
                  className={
                    p.featured
                      ? "relative overflow-hidden border-border/60 bg-background/60 shadow-sm"
                      : "border-border/60 bg-background/60"
                  }
                >
                  {p.featured ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500"
                    />
                  ) : null}
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{p.name}</span>
                      {p.featured ? <Badge>Most popular</Badge> : null}
                    </CardTitle>
                    <CardDescription>{p.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-semibold tracking-tight">
                      {p.price}
                      <span className="ml-1 text-sm font-normal text-muted-foreground">
                        {p.unit}
                      </span>
                    </p>
                    <Separator className="my-4" />
                    <ul className="grid gap-2 text-sm text-muted-foreground">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <BadgeCheck className="mt-0.5 h-4 w-4 text-emerald-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full" variant={p.featured ? "default" : "secondary"}>
                      <Link href="#contact" aria-label={`${p.cta} - ${p.name} plan`}>
                        {p.cta}
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <div>
                <h2 id="contact-title" className="text-3xl font-semibold tracking-tight">
                  Request a demo
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Tell us about your site and goals. We’ll respond within 1 business day
                  with next steps.
                </p>

                <div className="mt-6 rounded-xl border border-border/60 bg-background/60 p-6">
                  <p className="text-sm font-medium">What you’ll get</p>
                  <Separator className="my-3" />
                  <ul className="grid gap-2 text-sm text-muted-foreground">
                    {[
                      "A tailored ROI model",
                      "Safety + deployment plan",
                      "Integration checklist",
                      "Pilot timeline",
                    ].map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <BadgeCheck className="mt-0.5 h-4 w-4 text-emerald-400" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Card className="border-border/60 bg-background/60">
                <CardHeader>
                  <CardTitle>Contact form</CardTitle>
                  <CardDescription>
                    This is a demo form (no backend). It’s structured for accessibility.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="grid gap-4" aria-label="Contact Beyond Robotics">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Full name</Label>
                      <Input id="name" name="name" autoComplete="name" placeholder="Alex Morgan" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Work email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="alex@company.com"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" name="company" autoComplete="organization" placeholder="Company Inc." />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="message">What are you automating?</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Describe your workflow, environment, and success metrics..."
                        className="min-h-28"
                      />
                    </div>
                    <Button type="button" aria-label="Submit contact form">
                      Send request
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      By submitting, you agree to be contacted about Beyond Robotics.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator />

        {/* Footer */}
        <footer className="bg-background/40">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="grid gap-8 md:grid-cols-2 md:items-start">
              <div>
                <p className="text-sm font-semibold">Beyond Robotics</p>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Industrial autonomy for teams that need reliability, safety, and
                  measurable outcomes.
                </p>
              </div>
              <div className="grid gap-2 md:justify-self-end">
                <p className="text-sm font-medium">Navigate</p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Beyond Robotics. All rights reserved.</p>
              <p>
                Fictional demo landing page. Built with Next.js, shadcn/ui, and Tailwind.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
