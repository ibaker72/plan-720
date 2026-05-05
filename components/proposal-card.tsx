"use client";

import Link from "next/link";
import { Proposal } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Calendar, User, ArrowRight } from "lucide-react";

const statusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700",
  sent: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  declined: "bg-red-100 text-red-700",
};

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  const date = new Date(proposal.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={`/proposals/${proposal.id}`}>
      <div className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-md">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
              {proposal.title}
            </h3>
            <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {proposal.client_name}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {date}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{proposal.project_description}</p>
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-indigo-500 transition-colors ml-3 mt-1 shrink-0" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", statusColors[proposal.status])}>
            {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
          </span>
          {proposal.budget && (
            <span className="text-sm font-medium text-gray-900">{proposal.budget}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
