"use server";

import { z } from "zod";
import { BRAND } from "@/config/brand";

export type QuoteState = { ok: boolean; message: string } | null;

const schema = z.object({
  service: z.string().max(60).optional(),
  budget: z.string().max(40).optional(),
  timeline: z.string().max(40).optional(),
  details: z.string().trim().min(20, "Tell us a little more about your project (20+ characters)").max(5000),
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Please enter a valid email address").max(254),
  phone: z.string().trim().max(30).optional(),
  company: z.string().trim().max(100).optional(),
  estimate: z.string().max(300).optional(),
  website: z.string().max(0).optional(), // honeypot
});

/**
 * Sends a lead to the team inbox via Resend (RESEND_API_KEY + CONTACT_TO) and an auto-reply to the client.
 * Without those env vars the lead is written to the server log, so the form still works in development.
 */
export async function submitQuote(_: QuoteState, formData: FormData): Promise<QuoteState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  const d = parsed.data;
  const success = { ok: true, message: `Thanks ${d.name.split(" ")[0]}! We'll email you within one business day.` };
  if (d.website) return success;

  const lines = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone/WhatsApp: ${d.phone || "-"}`,
    `Company: ${d.company || "-"}`,
    `Service: ${d.service || "-"}`,
    `Budget: ${d.budget || "-"}`,
    `Timeline: ${d.timeline || "-"}`,
    `Estimator: ${d.estimate || "-"}`,
    "",
    d.details,
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    console.log(`[lead]\n${lines}`);
    return success;
  }
  const send = (body: object) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.CONTACT_FROM ?? `${BRAND.name} <onboarding@resend.dev>`, ...body }),
    });
  const res = await send({ to, reply_to: d.email, subject: `New lead: ${d.name} — ${d.service || "project"}`, text: lines });
  if (!res.ok) return { ok: false, message: `Sorry, something went wrong. Please email us at ${BRAND.email}.` };
  // The auto-reply is a courtesy; a failure here should not fail the enquiry.
  await send({
    to: d.email,
    subject: `We received your project details — ${BRAND.name}`,
    text: `Hi ${d.name.split(" ")[0]},\n\nThanks for reaching out! A product lead will review your project and reply within one business day with next steps and a time for your free strategy call.\n\n— ${BRAND.name}`,
  }).catch(() => undefined);
  return success;
}
