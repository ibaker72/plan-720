export type ProposalStatus = "draft" | "sent" | "accepted" | "declined";

export interface Proposal {
  id: string;
  user_id: string;
  title: string;
  client_name: string;
  client_email: string | null;
  project_type: string;
  project_description: string;
  budget: string | null;
  timeline: string | null;
  content: string;
  status: ProposalStatus;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  business_name: string | null;
  stripe_customer_id: string | null;
  plan: "free" | "starter" | "pro";
  proposals_used: number;
  proposals_reset_at: string;
}
