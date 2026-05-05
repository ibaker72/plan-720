"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Proposal, ProposalStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  ArrowLeft, Copy, CheckCircle, Send, Trash2,
  Edit3, Clock, FileCheck, XCircle
} from "lucide-react";

const STATUS_OPTIONS: { value: ProposalStatus; label: string; icon: React.ElementType; color: string }[] = [
  { value: "draft", label: "Draft", icon: Clock, color: "text-gray-500" },
  { value: "sent", label: "Sent", icon: Send, color: "text-blue-500" },
  { value: "accepted", label: "Accepted", icon: FileCheck, color: "text-green-500" },
  { value: "declined", label: "Declined", icon: XCircle, color: "text-red-500" },
];

export default function ProposalPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();

  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("proposals").select("*").eq("id", id).single();
      if (data) {
        setProposal(data as Proposal);
        setEditContent(data.content);
      }
      setLoading(false);
    }
    load();
  }, [id, supabase]);

  async function handleCopy() {
    if (!proposal) return;
    await navigator.clipboard.writeText(proposal.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleStatusChange(status: ProposalStatus) {
    if (!proposal) return;
    setSavingStatus(true);
    const { data } = await supabase
      .from("proposals")
      .update({ status })
      .eq("id", proposal.id)
      .select()
      .single();
    if (data) setProposal(data as Proposal);
    setSavingStatus(false);
  }

  async function handleSaveEdit() {
    if (!proposal) return;
    const { data } = await supabase
      .from("proposals")
      .update({ content: editContent, updated_at: new Date().toISOString() })
      .eq("id", proposal.id)
      .select()
      .single();
    if (data) {
      setProposal(data as Proposal);
      setEditing(false);
    }
  }

  async function handleDelete() {
    if (!proposal || !confirm("Delete this proposal? This cannot be undone.")) return;
    setDeleting(true);
    await supabase.from("proposals").delete().eq("id", proposal.id);
    router.push("/dashboard");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
        </div>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="text-xl font-semibold text-gray-900">Proposal not found</h2>
          <Link href="/dashboard" className="mt-4 inline-block">
            <Button variant="secondary">Back to dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentStatus = STATUS_OPTIONS.find((s) => s.value === proposal.status);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-6">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{proposal.title}</h1>
              <p className="text-gray-500 mt-1">For {proposal.client_name}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={handleCopy}>
                {copied ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setEditing(!editing)}>
                <Edit3 className="h-4 w-4" />
                {editing ? "Cancel" : "Edit"}
              </Button>
              <Button variant="danger" size="sm" onClick={handleDelete} loading={deleting}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Proposal content */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white border border-gray-200 overflow-hidden">
              <div className="bg-indigo-600 px-6 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                </div>
                <span className="text-indigo-200 text-sm ml-2">{proposal.title}</span>
              </div>
              <div className="p-8">
                {editing ? (
                  <div className="space-y-4">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full h-[500px] rounded-lg border border-gray-300 p-4 text-sm font-mono focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleSaveEdit}>Save changes</Button>
                      <Button variant="secondary" onClick={() => { setEditing(false); setEditContent(proposal.content); }}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-gray max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800">
                      {proposal.content}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Status */}
            <div className="rounded-2xl bg-white border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Status</h3>
              <div className="space-y-2">
                {STATUS_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleStatusChange(option.value)}
                    disabled={savingStatus}
                    className={cn(
                      "w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all",
                      proposal.status === option.value
                        ? "bg-indigo-50 text-indigo-700 font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    <option.icon className={cn("h-4 w-4", option.color)} />
                    {option.label}
                    {proposal.status === option.value && (
                      <CheckCircle className="h-3.5 w-3.5 text-indigo-500 ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="rounded-2xl bg-white border border-gray-200 p-4 space-y-3">
              <h3 className="text-sm font-semibold text-gray-900">Details</h3>
              {[
                { label: "Project type", value: proposal.project_type },
                { label: "Budget", value: proposal.budget },
                { label: "Timeline", value: proposal.timeline },
                { label: "Created", value: new Date(proposal.created_at).toLocaleDateString() },
              ].map(
                (item) =>
                  item.value && (
                    <div key={item.label}>
                      <div className="text-xs text-gray-500">{item.label}</div>
                      <div className="text-sm font-medium text-gray-900 mt-0.5">{item.value}</div>
                    </div>
                  )
              )}
              {proposal.client_email && (
                <div>
                  <div className="text-xs text-gray-500">Client email</div>
                  <a
                    href={`mailto:${proposal.client_email}?subject=${encodeURIComponent(proposal.title)}&body=${encodeURIComponent(proposal.content)}`}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700 mt-0.5 block"
                  >
                    Send via email →
                  </a>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="rounded-2xl bg-white border border-gray-200 p-4 space-y-2">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Actions</h3>
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={handleCopy}
              >
                <Copy className="h-4 w-4" />
                Copy proposal
              </Button>
              {proposal.client_email && (
                <a
                  href={`mailto:${proposal.client_email}?subject=${encodeURIComponent(proposal.title)}&body=${encodeURIComponent(proposal.content)}`}
                  className="block"
                >
                  <Button variant="secondary" size="sm" className="w-full">
                    <Send className="h-4 w-4" />
                    Send by email
                  </Button>
                </a>
              )}
              <Link href="/proposals/new" className="block">
                <Button variant="ghost" size="sm" className="w-full">
                  Create another
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
