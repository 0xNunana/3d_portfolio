"use server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const SEND_FAILED = "Your message could not be sent. Please email me instead.";

type Result = { data?: string; error?: string };

export const sendEmail = async (formData: FormData): Promise<Result> => {
  const sender = formData.get("senderEmail");
  const message = formData.get("senderMessage");

  // Filled in only by automated senders: accept quietly and send nothing.
  if (formData.get("website")) return {};

  if (typeof message !== "string" || !message.trim() || message.length > 5000) {
    return { error: "Please write a message of up to 5,000 characters" };
  }
  if (typeof sender !== "string" || sender.length > 500 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
    return { error: "Please provide a valid email address" };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: ` Portfolio <onboarding@resend.dev>`,
      to: "kudayapaul@gmail.com",
      subject: "Message from Portfolio Form",
      replyTo: sender,
      text: message,
    });
    // Provider details go to the server log, not to the visitor.
    if (error) {
      console.error("Contact form:", error.name);
      return { error: SEND_FAILED };
    }
    return { data: data?.id };
  } catch {
    console.error("Contact form: request failed");
    return { error: SEND_FAILED };
  }
};
