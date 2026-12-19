import { NextResponse } from "next/server";

/**
 * Validates the enquiry and forwards it to CONTACT_WEBHOOK_URL (e.g. a CRM,
 * Slack or email-service webhook). If no webhook is configured it returns 503
 * rather than pretending the message was delivered.
 */
export async function POST(req: Request) {
  const data = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!data) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (data.website) return NextResponse.json({ ok: true }); // honeypot

  const s = (k: string) => (typeof data[k] === "string" ? (data[k] as string).trim() : "");
  const name = s("name"), email = s("email"), message = s("message");
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5)
    return NextResponse.json({ error: "Please complete the required fields with a valid email." }, { status: 422 });

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ error: "Enquiries are not being accepted online yet. Please try again later." }, { status: 503 });

  const res = await fetch(hook, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, organisation: s("organisation"), type: s("type"), message, receivedAt: new Date().toISOString() }),
  }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
