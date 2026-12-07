import { NextResponse } from "next/server";
import { askClaudeChat, isClaudeConfigured, type ChatTurn } from "@/lib/claude";
import { buildChatSystemPrompt, fallbackReply } from "@/lib/chat-assistant";
import { getSettings } from "@/lib/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TURNS = 12; // conversation history sent to Claude
const MAX_CHARS = 800; // per message
const LIMIT = 20; // messages per IP …
const WINDOW_MS = 10 * 60 * 1000; // … per 10 minutes

// Best-effort rate limit (per server instance) to protect the API budget from abuse.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { answer: "You've sent a lot of messages. Please call or WhatsApp the clinic and our team will help you directly.", limited: true },
      { status: 429 }
    );
  }

  let body: { messages?: unknown; q?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Accept the full history ({messages}) or a single question ({q}) for backward compatibility.
  const raw: unknown[] = Array.isArray(body.messages) ? body.messages : typeof body.q === "string" ? [{ role: "user", content: body.q }] : [];
  const messages: ChatTurn[] = raw
    .filter((m): m is ChatTurn => {
      const r = m as ChatTurn;
      return (r?.role === "user" || r?.role === "assistant") && typeof r?.content === "string" && r.content.trim().length > 0;
    })
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);

  // The API requires the conversation to start with a user turn.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "No question" }, { status: 400 });
  }

  const settings = await getSettings();
  const res = await askClaudeChat(buildChatSystemPrompt(settings), messages);

  if (!res.usedClaude || !res.text) {
    if (res.error) console.warn("[chatbot]", res.error);
    // reason helps diagnose setup without exposing details:
    // "no_key" = ANTHROPIC_API_KEY missing on the server; "api_error" = key present but the API call failed (see Vercel logs).
    const reason = !isClaudeConfigured() ? "no_key" : "api_error";
    return NextResponse.json({ answer: fallbackReply(messages[messages.length - 1].content, settings), ai: false, reason });
  }
  return NextResponse.json({ answer: res.text, ai: true });
}
