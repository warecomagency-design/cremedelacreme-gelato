import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let payload: Record<string, unknown> = {};
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid payload" }, { status: 400 });
  }

  const lead = {
    receivedAt: new Date().toISOString(),
    company: String(payload.company ?? "").slice(0, 200),
    name: String(payload.name ?? "").slice(0, 200),
    country: String(payload.country ?? "").slice(0, 120),
    email: String(payload.email ?? "").slice(0, 200),
    phone: String(payload.phone ?? "").slice(0, 60),
    channel: String(payload.channel ?? "").slice(0, 120),
    volume: String(payload.volume ?? "").slice(0, 120),
    message: String(payload.message ?? "").slice(0, 2000),
    source: String(payload.source ?? "site").slice(0, 80),
  };

  if (!lead.company || !lead.name || !lead.email) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 422 });
  }

  // Structured log — visible in Vercel logs. Swap for a CRM webhook when ready.
  console.log("[LEAD]", JSON.stringify(lead));

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("[LEAD] webhook failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}
