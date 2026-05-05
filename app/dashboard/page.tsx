import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/navbar";
import { ProposalCard } from "@/components/proposal-card";
import { Button } from "@/components/ui/button";
import { Proposal } from "@/lib/types";
import { Plus, FileText, TrendingUp, CheckCircle, Clock } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  const { data: proposals } = await supabase
    .from("proposals")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const proposalList = (proposals ?? []) as Proposal[];

  const stats = {
    total: proposalList.length,
    sent: proposalList.filter((p) => p.status === "sent").length,
    accepted: proposalList.filter((p) => p.status === "accepted").length,
    draft: proposalList.filter((p) => p.status === "draft").length,
  };

  const planLimits: Record<string, number> = { free: 3, starter: 30, pro: -1 };
  const plan = profile?.plan ?? "free";
  const used = profile?.proposals_used ?? 0;
  const limit = planLimits[plan];
  const remaining = limit === -1 ? null : Math.max(0, limit - used);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {profile?.full_name ? `Hey, ${profile.full_name.split(" ")[0]}` : "Dashboard"}
            </h1>
            <p className="text-gray-500 mt-1">
              {remaining !== null
                ? `${remaining} proposal${remaining !== 1 ? "s" : ""} remaining this month`
                : "Unlimited proposals"}
              {" · "}
              <span className="capitalize font-medium text-indigo-600">{plan} plan</span>
            </p>
          </div>
          <Link href="/proposals/new">
            <Button size="md">
              <Plus className="h-4 w-4" />
              New proposal
            </Button>
          </Link>
        </div>

        {/* Upgrade banner for free users */}
        {plan === "free" && remaining !== null && remaining <= 1 && (
          <div className="mb-6 rounded-xl bg-indigo-600 p-4 flex items-center justify-between">
            <div className="text-white">
              <p className="font-semibold">
                {remaining === 0 ? "You've used all your free proposals" : "Last free proposal remaining"}
              </p>
              <p className="text-indigo-200 text-sm mt-0.5">Upgrade to keep winning clients with ProposeAI</p>
            </div>
            <Link href="/settings#billing">
              <Button variant="secondary" size="sm">Upgrade now</Button>
            </Link>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total proposals", value: stats.total, icon: FileText, color: "text-gray-600" },
            { label: "Sent", value: stats.sent, icon: TrendingUp, color: "text-blue-600" },
            { label: "Accepted", value: stats.accepted, icon: CheckCircle, color: "text-green-600" },
            { label: "Drafts", value: stats.draft, icon: Clock, color: "text-yellow-600" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white border border-gray-200 p-4">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                {stat.label}
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Proposals list */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your proposals</h2>
          {proposalList.length === 0 ? (
            <div className="text-center rounded-2xl border-2 border-dashed border-gray-300 bg-white py-16">
              <FileText className="h-10 w-10 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No proposals yet</h3>
              <p className="text-gray-500 mt-1 mb-6">Generate your first AI-powered proposal in under 3 minutes.</p>
              <Link href="/proposals/new">
                <Button>
                  <Plus className="h-4 w-4" />
                  Create your first proposal
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {proposalList.map((proposal) => (
                <ProposalCard key={proposal.id} proposal={proposal} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
