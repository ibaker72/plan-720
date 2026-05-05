import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@/lib/supabase/server";

const PLAN_LIMITS: Record<string, number> = {
  free: 3,
  starter: 30,
  pro: Infinity,
};

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check usage limits
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const plan = profile?.plan ?? "free";
  const limit = PLAN_LIMITS[plan];
  const used = profile?.proposals_used ?? 0;

  // Reset monthly counter if needed
  const resetAt = new Date(profile?.proposals_reset_at ?? 0);
  const now = new Date();
  const needsReset = now.getMonth() !== resetAt.getMonth() || now.getFullYear() !== resetAt.getFullYear();

  let currentUsed = used;
  if (needsReset) {
    currentUsed = 0;
    await supabase
      .from("profiles")
      .update({ proposals_used: 0, proposals_reset_at: now.toISOString() })
      .eq("id", user.id);
  }

  if (plan !== "pro" && currentUsed >= limit) {
    return NextResponse.json(
      { error: "You've reached your proposal limit. Upgrade to continue." },
      { status: 403 }
    );
  }

  const body = await req.json();
  const {
    client_name,
    client_email,
    project_type,
    project_description,
    budget,
    timeline,
    your_experience,
    tone = "professional",
  } = body;

  if (!client_name || !project_type || !project_description) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const toneGuides: Record<string, string> = {
    professional: "formal, confident, and authoritative",
    friendly: "warm, approachable, and conversational",
    bold: "direct, confident, and results-focused",
  };
  const toneGuide = toneGuides[tone] ?? toneGuides.professional;

  const prompt = `You are an expert freelance proposal writer. Write a compelling, professional project proposal.

CLIENT: ${client_name}
PROJECT TYPE: ${project_type}
PROJECT DESCRIPTION: ${project_description}
${budget ? `BUDGET: ${budget}` : ""}
${timeline ? `TIMELINE: ${timeline}` : ""}
${your_experience ? `FREELANCER BACKGROUND: ${your_experience}` : ""}
TONE: ${toneGuide}

Write a complete, persuasive proposal with these sections:
1. A personalized opening that addresses the client by name and shows you understand their specific situation
2. Understanding of the Problem (show you've listened and understand their challenges)
3. Proposed Solution (what you'll do, how, and why it will work)
4. Scope of Work (clear bullet-point list of deliverables)
5. Timeline (breakdown of phases)
6. Investment (the fee structure${budget ? ` — use this budget: ${budget}` : ""})
7. About Me / Why Us (briefly and specifically why you're the right person)
8. Next Steps (clear CTA — typically a discovery call or signed agreement)

Guidelines:
- Start with "Dear [Client Name]," or similar direct address
- Keep it focused on the client's ROI and outcomes, not just deliverables
- Use specific numbers and examples where possible
- Avoid generic filler phrases like "I am passionate about" or "synergy"
- Make the investment section clear and confident — never apologetic
- End with a clear, low-friction call to action
- Total length: 400-600 words (tight and compelling, not exhaustive)

Write the proposal now:`;

  try {
    const anthropicApiKey = process.env.ANTHROPIC_API_KEY;

    if (!anthropicApiKey) {
      return NextResponse.json({ error: "AI service is not configured" }, { status: 503 });
    }

    const anthropic = new Anthropic({
      apiKey: anthropicApiKey,
    });

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0].type === "text" ? message.content[0].text : "";

    const title = `${project_type} Proposal — ${client_name}`;

    // Save to database
    const { data: proposal, error: dbError } = await supabase
      .from("proposals")
      .insert({
        user_id: user.id,
        title,
        client_name,
        client_email: client_email || null,
        project_type,
        project_description,
        budget: budget || null,
        timeline: timeline || null,
        content,
        status: "draft",
      })
      .select()
      .single();

    if (dbError) {
      console.error("DB error:", dbError);
      return NextResponse.json({ error: "Failed to save proposal" }, { status: 500 });
    }

    // Increment usage counter
    await supabase
      .from("profiles")
      .update({ proposals_used: currentUsed + 1 })
      .eq("id", user.id);

    return NextResponse.json({ id: proposal.id });
  } catch (err) {
    console.error("AI generation error:", err);
    return NextResponse.json({ error: "Failed to generate proposal" }, { status: 500 });
  }
}
