"use server";

import { Resend } from "resend";
import { site } from "@/lib/content";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fields?: Partial<Record<"name" | "email" | "message", string>> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("company") ?? "").trim()) return { status: "success" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fields: Partial<Record<"name" | "email" | "message", string>> = {};
  if (!name || name.length > 120) fields.name = "Please add your name.";
  if (!EMAIL.test(email) || email.length > 320) fields.email = "Please enter a valid email address.";
  if (message.length < 10) fields.message = "Please write at least a sentence.";
  if (message.length > 5000) fields.message = "Please keep it under 5,000 characters.";
  if (Object.keys(fields).length) return { status: "error", message: "Please check the highlighted fields.", fields };

  if (!process.env.RESEND_API_KEY) {
    return { status: "error", message: `The form is unavailable right now. Please email ${site.email} directly.` };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: site.email,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    });
    if (error) throw new Error(error.message);
    return { status: "success" };
  } catch {
    return { status: "error", message: `Your message could not be sent. Please email ${site.email} directly.` };
  }
}
