"use client";

import { useEffect, useRef, useState } from "react";
import { interestAreas } from "@/lib/site";
import { validateCv } from "@/lib/files";
import { careerFromForm } from "@/lib/validation";
import { Consent, Field, FormBanner, Honeypot, SelectInput, SubmitButton, TextArea, TextInput } from "@/components/forms/fields";

type Status = "idle" | "submitting" | "success" | "error";

export function CareerForm({
  position,
  onPositionChange,
  session,
}: {
  position: string;
  onPositionChange: (value: string) => void;
  session: number;
}) {
  const started = useRef(0);
  const errorSummary = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState("");
  const [seenSession, setSeenSession] = useState(session);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "error") errorSummary.current?.focus();
  }, [status, errors]);

  if (session !== seenSession) {
    setSeenSession(session);
    setStatus("idle");
    setMessage("");
    setErrors({});
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = careerFromForm(data);
    const nextErrors: Record<string, string> = {};
    if (!parsed.success) {
      for (const [key, value] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (value?.[0]) nextErrors[key] = value[0];
      }
    }

    setStatus("submitting");
    const file = data.get("cv");
    if (!(file instanceof File)) {
      nextErrors.cv = "Attach a CV.";
    } else {
      try {
        const cv = await validateCv(file);
        if (!cv.ok) nextErrors.cv = cv.message;
      } catch {
        nextErrors.cv = "The CV could not be read. Select the file again.";
      }
    }

    if (Object.keys(nextErrors).length) {
      setStatus("error");
      setMessage("Check the highlighted fields.");
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    data.set("form_started_at", String(started.current));

    try {
      const response = await fetch("/api/careers", { method: "POST", body: data });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
      } | null;
      if (response.ok && payload?.ok) {
        form.reset();
        setFileName("");
        setStatus("success");
        setMessage(payload.message || "Your expression of interest has been received.");
        return;
      }
      setStatus("error");
      setMessage(payload?.message || "The application could not be submitted.");
      setErrors(payload?.fieldErrors || {});
    } catch {
      setStatus("error");
      setMessage("The application could not be submitted. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return <FormBanner tone="success" message={message} />;
  }

  return (
    <form onSubmit={onSubmit} noValidate encType="multipart/form-data" className="relative space-y-5">
      <p className="text-sm text-muted">
        Required fields are marked with an asterisk. These roles are areas of interest, not published vacancies.
      </p>
      {status === "error" && message ? (
        <div ref={errorSummary} tabIndex={-1} className="scroll-mt-24">
          <FormBanner tone="error" message={Object.values(errors)[0] || message} />
        </div>
      ) : null}
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="full_name" required error={errors.full_name}>
          {(props) => <TextInput {...props} autoComplete="name" />}
        </Field>
        <Field label="Email address" name="email" required error={errors.email}>
          {(props) => <TextInput {...props} type="email" autoComplete="email" />}
        </Field>
        <Field label="Phone number" name="phone" error={errors.phone} hint="Optional.">
          {(props) => <TextInput {...props} type="tel" autoComplete="tel" />}
        </Field>
        <Field label="Country" name="country" required error={errors.country}>
          {(props) => <TextInput {...props} autoComplete="country-name" />}
        </Field>
      </div>
      <Field label="Position of interest" name="position_interest" required error={errors.position_interest}>
        {(props) => (
          <SelectInput
            {...props}
            options={interestAreas}
            placeholder="Select an area"
            value={position}
            onValueChange={onPositionChange}
          />
        )}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="LinkedIn profile" name="linkedin_url" error={errors.linkedin_url} hint="Optional. Full URL.">
          {(props) => <TextInput {...props} type="url" autoComplete="url" />}
        </Field>
        <Field label="GitHub profile" name="github_url" error={errors.github_url} hint="Optional. Full URL.">
          {(props) => <TextInput {...props} type="url" />}
        </Field>
      </div>
      <Field label="Years of relevant experience" name="years_experience" required error={errors.years_experience}>
        {(props) => <TextInput {...props} type="number" />}
      </Field>
      <Field
        label="CV"
        name="cv"
        required
        error={errors.cv}
        hint="PDF, DOC, or DOCX. 4 MB maximum. The file is stored privately."
      >
        {(props) => (
          <input
            id={props.id}
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            required={props.required}
            aria-invalid={props.invalid || undefined}
            aria-describedby={props.describedBy}
            className="field-control file:mr-3 file:border-0 file:bg-transparent file:text-sm file:text-ink"
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
          />
        )}
      </Field>
      {fileName ? <p className="font-mono text-[12px] text-muted">Selected: {fileName}</p> : null}
      <Field label="Additional information" name="additional_information" error={errors.additional_information} hint="Optional.">
        {(props) => <TextArea {...props} />}
      </Field>
      <p className="text-sm text-muted">
        We save the operating system name your browser reports with your application for troubleshooting.
      </p>
      <Consent error={errors.privacy_consent} />
      <SubmitButton pending={status === "submitting"} label="Submit expression of interest" />
    </form>
  );
}
