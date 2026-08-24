import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  company: z.string().optional(),
  serviceRequired: z.string().min(1, "Select a service"),
  budget: z.string().optional(),
  message: z.string().min(10, "Tell us a little more"),
  preferredContactMethod: z.string().optional(),
});

// NOTE: This route validates and acknowledges submissions. In production,
// wire it to Supabase (contact_messages table), generate a lead ID, send a
// confirmation email to the visitor, a notification email to Marvetics,
// and fire the WhatsApp notification + analytics conversion event.
// Never expose Supabase service-role keys to the client — this route is
// exactly where that secret-side logic belongs, read from env vars via
// `process.env`, never committed to the repo.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const leadId = `MKT-${Date.now().toString(36).toUpperCase()}`;

    // TODO: insert into Supabase `contact_messages`
    // TODO: send confirmation + notification emails
    // TODO: trigger WhatsApp notification
    // TODO: server-side conversion event (GA4 Measurement Protocol)

    return NextResponse.json({ ok: true, leadId });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
