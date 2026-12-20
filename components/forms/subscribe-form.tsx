"use client";

import { useEffect, useRef, useState } from "react";
import { subscribeFromForm, type SubscribeSource } from "@/lib/validation";
import { Consent, Field, FormBanner, Honeypot, SubmitButton, TextInput } from "@/components/forms/fields";

type Status = "idle" | "submitting" | "success" | "error";

export function SubscribeForm({
  source,
  compact = false,
}: {
  source: SubscribeSource;
  compact?: boolean;
}) {
  const started = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    started.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = subscribeFromForm(new FormData(form));
    if (!parsed.success) {
      setStatus("error");
      setMessage("Check the highlighted fields.");
      setErrors(Object.fromEntries(Object.entries(parsed.error.flatten().fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""])));
      return;
    }

    setStatus("submitting");
    setErrors({});
    const data = new FormData(form);
    data.set("form_started_at", String(started.current));

    try {
      const response = await fetch("/api/subscribe", { method: "POST", body: data });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
      } | null;
      if (response.ok && payload?.ok) {
        form.reset();
        setStatus("success");
        setMessage(payload.message || "Your email has been recorded for Insights updates.");
        return;
      }
      setStatus("error");
      setMessage(payload?.message || "The subscription could not be submitted.");
      setErrors(payload?.fieldErrors || {});
    } catch {
      setStatus("error");
      setMessage("The subscription could not be submitted. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <FormBanner
        tone="success"
        message={message || "Your email has been recorded for Insights updates. We do not send promotional mail."}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-4">
      {status === "error" && message ? <FormBanner tone="error" message={message} /> : null}
      <Honeypot />
      <input type="hidden" name="source" value={source} />
      <Field label="Email" name="email" required error={errors.email}>
        {(props) => <TextInput {...props} type="email" autoComplete="email" />}
      </Field>
      <Consent error={errors.privacy_consent} />
      <div className={compact ? "sm:flex sm:justify-end" : undefined}>
        <SubmitButton pending={status === "submitting"} label="Subscribe" />
      </div>
    </form>
  );
}
