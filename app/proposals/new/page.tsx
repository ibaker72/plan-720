"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/navbar";
import { Zap, ArrowLeft, Sparkles } from "lucide-react";

const PROJECT_TYPES = [
  "Web Design",
  "Web Development",
  "Mobile App",
  "Brand Identity",
  "Copywriting",
  "SEO / Content",
  "Video Production",
  "Photography",
  "Consulting",
  "Other",
];

export default function NewProposalPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    client_name: "",
    client_email: "",
    project_type: "",
    project_description: "",
    budget: "",
    timeline: "",
    your_experience: "",
    tone: "professional",
  });

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/proposals/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to generate proposal");
        setLoading(false);
        return;
      }

      router.push(`/proposals/${data.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">New proposal</h1>
              <p className="text-gray-500 text-sm">Fill in the details and AI will write the rest</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleGenerate} className="space-y-6">
          {/* Client Info */}
          <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900">Client information</h2>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Client / Company name *"
                id="client_name"
                placeholder="Acme Corp"
                value={form.client_name}
                onChange={(e) => handleChange("client_name", e.target.value)}
                required
              />
              <Input
                label="Client email (optional)"
                id="client_email"
                type="email"
                placeholder="client@example.com"
                value={form.client_email}
                onChange={(e) => handleChange("client_email", e.target.value)}
              />
            </div>
          </div>

          {/* Project Details */}
          <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900">Project details</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project type *</label>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleChange("project_type", type)}
                    className={`rounded-lg px-3 py-1.5 text-sm border transition-all ${
                      form.project_type === type
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <Textarea
              label="Project description *"
              id="project_description"
              placeholder="Describe the project scope, goals, and what the client needs. The more detail you provide, the better the proposal."
              rows={5}
              value={form.project_description}
              onChange={(e) => handleChange("project_description", e.target.value)}
              hint="Be specific: what problem are you solving? What are the deliverables?"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Budget range"
                id="budget"
                placeholder="e.g. $3,000 – $5,000"
                value={form.budget}
                onChange={(e) => handleChange("budget", e.target.value)}
              />
              <Input
                label="Timeline"
                id="timeline"
                placeholder="e.g. 4–6 weeks"
                value={form.timeline}
                onChange={(e) => handleChange("timeline", e.target.value)}
              />
            </div>
          </div>

          {/* Your Background */}
          <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900">Your background (optional)</h2>
            <Textarea
              label="Relevant experience & wins"
              id="your_experience"
              placeholder="e.g. 5 years in e-commerce design, helped Shopify stores increase conversions by 35%, worked with 50+ DTC brands..."
              rows={3}
              value={form.your_experience}
              onChange={(e) => handleChange("your_experience", e.target.value)}
              hint="This gets woven into the proposal to build trust."
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
              <div className="flex gap-3">
                {["professional", "friendly", "bold"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleChange("tone", t)}
                    className={`rounded-lg px-4 py-2 text-sm border capitalize transition-all ${
                      form.tone === t
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            type="submit"
            loading={loading}
            size="lg"
            className="w-full"
            disabled={!form.client_name || !form.project_type || !form.project_description}
          >
            <Zap className="h-4 w-4" />
            {loading ? "Generating your proposal..." : "Generate proposal with AI"}
          </Button>
        </form>
      </main>
    </div>
  );
}
