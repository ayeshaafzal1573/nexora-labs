"use server";

import { z } from "zod";

export type ContactState = { ok: boolean; message: string } | null;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Please enter a valid email").max(254),
  company: z.string().trim().max(100).optional(),
  budget: z.string().max(40).optional(),
  service: z.string().max(60).optional(),
  message: z.string().trim().min(20, "Tell us a little more (20+ characters)").max(5000),
  website: z.string().max(0).optional(), // honeypot: real people leave it empty
});

/**
 * Validates an enquiry and emails it via Resend when RESEND_API_KEY and CONTACT_TO are set.
 * Without them (e.g. local dev) the enquiry is only logged on the server.
 */
export async function sendEnquiry(_: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  const d = parsed.data;
  if (d.website) return { ok: true, message: "Thanks! We'll be in touch within one business day." };

  const text = `New enquiry from ${d.name} <${d.email}>\nCompany: ${d.company || "-"}\nService: ${d.service || "-"}\nBudget: ${d.budget || "-"}\n\n${d.message}`;
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (key && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Nexora Website <onboarding@resend.dev>", to, reply_to: d.email, subject: `New project enquiry — ${d.name}`, text }),
    });
    if (!res.ok) return { ok: false, message: "Something went wrong sending your message. Please email us directly." };
  } else {
    console.log(text);
  }
  return { ok: true, message: "Thanks! We'll be in touch within one business day." };
}
