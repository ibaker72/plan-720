import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { CheckCircle, Zap, Clock, TrendingUp, FileText, Star } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Generate in seconds",
    description: "Describe your project and client — AI writes a polished, professional proposal instantly.",
  },
  {
    icon: Clock,
    title: "Save 2+ hours per proposal",
    description: "Stop staring at a blank page. Go from brief to ready-to-send in under 3 minutes.",
  },
  {
    icon: TrendingUp,
    title: "Win more clients",
    description: "Proposals that speak to client pain points, built on proven frameworks that convert.",
  },
];

const testimonials = [
  {
    quote: "I used to spend half a day writing proposals. Now I send them in 5 minutes and my close rate went up 40%.",
    author: "Sarah K.",
    role: "Freelance Designer",
  },
  {
    quote: "The AI understands what clients actually want to read. My proposals feel personal, not templated.",
    author: "Marcus T.",
    role: "Web Developer",
  },
  {
    quote: "Finally a tool built for freelancers. I've already paid for a year in time saved in the first month.",
    author: "Priya M.",
    role: "Copywriter & Strategist",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "",
    description: "Try it out",
    features: ["3 proposals total", "AI generation", "Copy & export"],
    cta: "Start free",
    href: "/auth?tab=signup",
    highlight: false,
  },
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    description: "For active freelancers",
    features: ["30 proposals/month", "AI generation", "PDF export", "Email sharing", "Status tracking"],
    cta: "Start Starter",
    href: "/auth?tab=signup&plan=starter",
    highlight: true,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "For agencies & power users",
    features: ["Unlimited proposals", "Custom branding", "E-signatures", "Analytics dashboard", "Priority support"],
    cta: "Start Pro",
    href: "/auth?tab=signup&plan=pro",
    highlight: false,
  },
];

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-white">
      <Navbar user={user} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 mb-6">
              <Star className="h-3.5 w-3.5 fill-indigo-500 text-indigo-500" />
              Trusted by 2,400+ freelancers
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
              Proposals that win clients,
              <br />
              <span className="text-indigo-600">written by AI in seconds</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
              Stop spending hours writing proposals. Tell ProposeAI about your project and get a
              professional, personalized proposal ready to send — in under 3 minutes.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth?tab=signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Generate your first proposal free
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  See how it works
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required · 3 free proposals</p>
          </div>

          {/* Mock proposal preview */}
          <div className="mt-16 mx-auto max-w-3xl">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden">
              <div className="bg-indigo-600 px-6 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-indigo-400" />
                  <div className="h-3 w-3 rounded-full bg-indigo-400" />
                  <div className="h-3 w-3 rounded-full bg-indigo-400" />
                </div>
                <span className="text-indigo-200 text-sm ml-2">ProposeAI — New Proposal</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Generated proposal for</div>
                  <div className="text-lg font-semibold text-gray-900">Acme Corp — E-commerce Redesign</div>
                </div>
                <div className="space-y-3 text-sm text-gray-700">
                  <p className="font-medium text-gray-900">Dear Michael,</p>
                  <p>Thank you for taking the time to discuss your vision for Acme Corp&apos;s e-commerce platform. I understand you&apos;re looking to increase conversion rates and modernize the shopping experience — challenges I&apos;ve helped 12 similar brands solve in the past 3 years.</p>
                  <p className="text-gray-400 italic">...continues with scope, timeline, investment, and next steps...</p>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">Ready to send</span>
                  <span className="text-xs text-gray-500">Generated in 8 seconds</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
            <p className="mt-4 text-lg text-gray-600">Three steps from idea to sent proposal</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Describe the project", desc: "Fill in your client's name, project type, scope, and budget. Takes 60 seconds." },
              { step: "2", title: "AI writes the proposal", desc: "ProposeAI generates a tailored proposal with executive summary, scope, timeline, and pricing." },
              { step: "3", title: "Send and get paid", desc: "Review, tweak if needed, and send directly from the app. Track when it's opened." },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-2xl bg-white border border-gray-200 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 mb-4">
                  <feature.icon className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Freelancers love it</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.author} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-4">
                  <div className="font-medium text-gray-900">{t.author}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Simple, honest pricing</h2>
            <p className="mt-4 text-lg text-gray-600">Start free. Upgrade when you&apos;re winning more work.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 ${
                  plan.highlight
                    ? "border-indigo-500 bg-indigo-600 text-white shadow-lg scale-105"
                    : "border-gray-200 bg-white"
                }`}
              >
                {plan.highlight && (
                  <div className="inline-block rounded-full bg-indigo-500 px-3 py-1 text-xs font-medium text-white mb-3">
                    Most popular
                  </div>
                )}
                <div className={`text-sm font-medium ${plan.highlight ? "text-indigo-200" : "text-gray-500"}`}>
                  {plan.description}
                </div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={plan.highlight ? "text-indigo-200" : "text-gray-500"}>{plan.period}</span>
                </div>
                <div className={`mt-1 text-xl font-semibold ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle className={`h-4 w-4 shrink-0 ${plan.highlight ? "text-indigo-300" : "text-indigo-600"}`} />
                      <span className={`text-sm ${plan.highlight ? "text-indigo-100" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href={plan.href} className="mt-8 block">
                  <Button
                    variant={plan.highlight ? "secondary" : "primary"}
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-indigo-600">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <FileText className="h-12 w-12 text-indigo-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white">Start sending better proposals today</h2>
          <p className="mt-4 text-lg text-indigo-200">3 free proposals. No credit card required.</p>
          <Link href="/auth?tab=signup" className="mt-8 inline-block">
            <Button size="lg" variant="secondary">
              Get started for free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600">
                <FileText className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-bold text-white">ProposeAI</span>
            </div>
            <p className="text-sm text-gray-500">© 2026 ProposeAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
