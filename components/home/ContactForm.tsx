"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/lib/actions";
import Magnetic from "@/components/Magnetic";

const initial: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const fieldError = (k: "name" | "email" | "message") => (state.status === "error" ? state.fields?.[k] : undefined);

  if (state.status === "success") {
    return (
      <div className="border border-accent/50 p-8" role="status">
        <p className="label text-accent">Message sent</p>
        <p className="mt-3 text-2xl font-medium tracking-[-0.02em]">Thank you. I&apos;ll reply by email, usually within a few days.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6" aria-describedby="form-status">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={fieldError("name")}>
          <input id="name" name="name" autoComplete="name" required maxLength={120} className={inputClass} aria-invalid={!!fieldError("name")} aria-describedby={fieldError("name") ? "name-error" : undefined} />
        </Field>
        <Field id="email" label="Email" error={fieldError("email")}>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={320} className={inputClass} aria-invalid={!!fieldError("email")} aria-describedby={fieldError("email") ? "email-error" : undefined} />
        </Field>
      </div>
      <Field id="message" label="Message" error={fieldError("message")}>
        <textarea id="message" name="message" required rows={6} maxLength={5000} className={`${inputClass} resize-y py-3`} aria-invalid={!!fieldError("message")} aria-describedby={fieldError("message") ? "message-error" : undefined} />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p id="form-status" role="status" aria-live="polite" className="text-sm text-muted">
          {state.status === "error" ? <span className="text-[#ff8a7a]">{state.message}</span> : "Messages go straight to my inbox."}
        </p>
        <Magnetic>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-12 items-center gap-3 bg-accent px-7 text-sm font-medium text-accent-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send message"}
            <span aria-hidden="true">→</span>
          </button>
        </Magnetic>
      </div>
    </form>
  );
}

const inputClass =
  "block w-full border-0 border-b border-line-strong bg-transparent px-0 py-2.5 text-lg text-paper outline-none transition-colors placeholder:text-faint focus:border-accent aria-[invalid=true]:border-[#ff8a7a]";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ff8a7a]">{error}</p>
      )}
    </div>
  );
}
