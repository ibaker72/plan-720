"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserProfile } from "@/lib/types";
import { CheckCircle, CreditCard, User, Zap } from "lucide-react";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$19/mo",
    features: ["30 proposals/month", "AI generation", "PDF export", "Email sharing"],
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$49/mo",
    features: ["Unlimited proposals", "Custom branding", "E-signatures", "Analytics", "Priority support"],
    highlight: true,
  },
];

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();

  const [user, setUser] = useState<{ email?: string; id?: string } | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [upgradingPlan, setUpgradingPlan] = useState<string | null>(null);
  const [upgraded, setUpgraded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUpgraded(params.get("upgrade") === "success");
  }, []);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth"); return; }
      setUser(user);

      const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (profile) {
        setProfile(profile as UserProfile);
        setName(profile.full_name ?? "");
        setBusinessName(profile.business_name ?? "");
      }
    }
    load();
  }, [router, supabase]);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!user?.id) return;
    setSaving(true);
    await supabase.from("profiles").update({ full_name: name, business_name: businessName }).eq("id", user.id);
    setSaved(true);
    setSaving(false);
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleUpgrade(planId: string) {
    setUpgradingPlan(planId);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
    else setUpgradingPlan(null);
  }

  const currentPlan = profile?.plan ?? "free";
  const planLimits: Record<string, number> = { free: 3, starter: 30, pro: -1 };
  const limit = planLimits[currentPlan];
  const used = profile?.proposals_used ?? 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

        {upgraded && (
          <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 flex items-center gap-2 text-green-700">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Upgrade successful! Welcome to the {currentPlan} plan.</span>
          </div>
        )}

        {/* Profile */}
        <section className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <User className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
          </div>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <Input label="Email" type="email" value={user?.email ?? ""} disabled />
            <Input
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Johnson"
            />
            <Input
              label="Business name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Alex Johnson Design Studio"
            />
            <Button type="submit" loading={saving}>
              {saved ? "Saved!" : "Save changes"}
            </Button>
          </form>
        </section>

        {/* Billing */}
        <section id="billing" className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Billing & Plan</h2>
          </div>

          {/* Current usage */}
          <div className="mb-6 rounded-xl bg-gray-50 border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Current plan</div>
                <div className="font-semibold text-gray-900 capitalize mt-0.5">{currentPlan}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Proposals used</div>
                <div className="font-semibold text-gray-900 mt-0.5">
                  {used} / {limit === -1 ? "∞" : limit}
                </div>
              </div>
            </div>
            {limit !== -1 && (
              <div className="mt-3">
                <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${Math.min(100, (used / limit) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {currentPlan === "pro" ? (
            <div className="text-center py-4">
              <Zap className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">You&apos;re on the Pro plan</p>
              <p className="text-sm text-gray-500 mt-1">Unlimited proposals and all features unlocked.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-xl border p-5 ${
                    plan.highlight ? "border-indigo-500 bg-indigo-50" : "border-gray-200"
                  } ${currentPlan === plan.id ? "ring-2 ring-indigo-500" : ""}`}
                >
                  {plan.highlight && (
                    <span className="inline-block rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-medium text-white mb-2">
                      Most popular
                    </span>
                  )}
                  <div className="font-semibold text-gray-900">{plan.name}</div>
                  <div className="text-2xl font-bold text-gray-900 mt-1">{plan.price}</div>
                  <ul className="mt-3 space-y-1.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {currentPlan === plan.id ? (
                    <Button variant="secondary" size="sm" className="w-full mt-4" disabled>
                      Current plan
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="w-full mt-4"
                      loading={upgradingPlan === plan.id}
                      onClick={() => handleUpgrade(plan.id)}
                    >
                      Upgrade to {plan.name}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
