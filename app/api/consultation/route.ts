import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const consultationSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  business: z.string().min(2, "Enter your business name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  industry: z.string().min(1, "Select your industry"),
  currentMarketing: z.string().optional(),
  goals: z.string().min(5, "Tell us your main goal"),
  budget: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional(),
});

// NOTE: mirrors /api/contact — insert into Supabase `consultations` table.
// `preferredDate` / `preferredTime` are captured as plain fields so a
// calendar integration (e.g. Google Calendar via a booking API) can be
// layered in later without changing the form contract.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = consultationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const leadId = `CNS-${Date.now().toString(36).toUpperCase()}`;

    // TODO: insert into Supabase `consultations`
    // TODO: send confirmation + notification emails
    // TODO: calendar integration for preferredDate/preferredTime

    return NextResponse.json({ ok: true, leadId });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
