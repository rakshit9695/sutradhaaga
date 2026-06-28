import { NextResponse } from "next/server";

type EnquiryPayload = {
  name?: string;
  email?: string;
  phone?: string;
  viewing?: string;
  piece?: string;
  message?: string;
  company?: string; // honeypot
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  // Honeypot — silently accept so bots think they succeeded.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();

  if (!name || !email || !isEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a name and a valid email." },
      { status: 422 }
    );
  }

  const enquiry = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone: body.phone?.trim() || "—",
    viewing: body.viewing?.trim() || "—",
    piece: body.piece?.trim() || "—",
    message: body.message?.trim() || "—",
  };

  // Concierge model: for now we log the enquiry on the server. This is the
  // single integration point — wire an email (Resend), a CRM, or a WhatsApp
  // Business notification here. The front end already expects { ok: true }.
  console.log("[sutradhaga] new enquiry", enquiry);

  return NextResponse.json({ ok: true });
}
