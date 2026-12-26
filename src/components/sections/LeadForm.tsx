"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Knob, buttonClass } from "@/components/ui/Button";
import { START } from "@/content/pages";

/**
 * Two-step lead form (design note: step 1 = Email; validate on blur and on Next).
 *
 * ASSUMPTIONS — confirm with the content owner:
 *  - Step 2 fields are not defined in the design or on the live site. Full name,
 *    mobile number and clinic name are used as the minimum a sales follow-up needs.
 *  - There is no submission endpoint yet. Set LEAD_ENDPOINT to a URL that accepts
 *    a JSON POST. Until then the form validates and shows the success state, but
 *    nothing is sent.
 */
const LEAD_ENDPOINT: string | null = null;

type Field = "email" | "name" | "phone" | "clinic";
type Values = Record<Field, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Saudi mobile: 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX or 009665XXXXXXXX (spaces/dashes ignored)
const KSA_MOBILE_RE = /^(?:\+?966|00966|0)?5\d{8}$/;

function validate(field: Field, v: string): string | null {
  const value = v.trim();
  switch (field) {
    case "email":
      if (!value) return "Please enter your email.";
      return EMAIL_RE.test(value) ? null : "Please enter a valid email, e.g. name@clinic.sa";
    case "name":
      return value.length >= 2 ? null : "Please enter your full name.";
    case "phone":
      if (!value) return "Please enter your mobile number.";
      return KSA_MOBILE_RE.test(value.replace(/[\s-]/g, "")) ? null : "Please enter a Saudi mobile number, e.g. 05XXXXXXXX";
    case "clinic":
      return value.length >= 2 ? null : "Please enter your clinic name.";
  }
}

const STEP_FIELDS: Field[][] = [["email"], ["name", "phone", "clinic"]];

const LABELS: Record<Field, { label: string; placeholder: string; type: string; autoComplete: string; inputMode?: "email" | "tel" }> = {
  email: { label: "Email", placeholder: "name@clinic.sa", type: "email", autoComplete: "email", inputMode: "email" },
  name: { label: "Full name", placeholder: "Your name", type: "text", autoComplete: "name" },
  phone: { label: "Mobile number", placeholder: "05XXXXXXXX", type: "tel", autoComplete: "tel", inputMode: "tel" },
  clinic: { label: "Clinic name", placeholder: "Your clinic", type: "text", autoComplete: "organization" },
};

export function LeadForm() {
  const id = useId();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({ email: "", name: "", phone: "", clinic: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Move focus to the first field of the new step (not on first render).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    panel.current?.querySelector<HTMLElement>("input, [data-focus-target]")?.focus();
  }, [step, status]);

  const set = (f: Field, v: string) => {
    setValues((s) => ({ ...s, [f]: v }));
    if (errors[f]) setErrors((e) => ({ ...e, [f]: validate(f, v) ?? undefined }));
  };
  // Validate on blur only once something was typed (or an error is already showing):
  // an error appearing under an empty field would shift the button mid-click.
  const blur = (f: Field) => {
    if (!values[f].trim() && !errors[f]) return;
    setErrors((e) => ({ ...e, [f]: validate(f, values[f]) ?? undefined }));
  };

  const checkStep = (s: number) => {
    const next: Partial<Record<Field, string>> = {};
    for (const f of STEP_FIELDS[s]) {
      const err = validate(f, values[f]);
      if (err) next[f] = err;
    }
    setErrors((e) => ({ ...e, ...next }));
    const firstBad = STEP_FIELDS[s].find((f) => next[f]);
    if (firstBad) document.getElementById(`${id}-${firstBad}`)?.focus();
    return !firstBad;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!checkStep(step)) return;
    if (step === 0) {
      setStep(1);
      return;
    }
    if (!LEAD_ENDPOINT) {
      setStatus("done");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      setStatus(res.ok ? "done" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const total = STEP_FIELDS.length;

  return (
    <div id="lead-form" data-scroll-reveal="" className="scroll-mt-28 self-start rounded-panel bg-white p-6 shadow-card ring-1 ring-line lg:p-10">
      <h2 className="text-[26px] lg:text-[32px]">{START.form.title}</h2>
      <p className="mt-3 text-sm/6 text-muted">{START.form.body}</p>

      <div ref={panel} aria-live="polite">
        {status === "done" ? (
          <div className="mt-8 flex flex-col items-start gap-4 motion-safe:animate-[fade-up_.5s_cubic-bezier(.16,1,.3,1)]">
            <span className="bg-chip grid size-14 place-items-center rounded-full text-white">
              <Icon name="check" size={26} />
            </span>
            <p data-focus-target="" tabIndex={-1} className="font-display text-xl font-semibold outline-none">
              Thank you, {values.name.trim().split(" ")[0]}.
            </p>
            <p className="text-sm/6 text-muted">We&apos;ve received your details and will be in touch at {values.email.trim()}.</p>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="mt-7" aria-describedby={`${id}-progress`}>
            <div key={step} className="grid gap-5 motion-safe:animate-[fade-up_.45s_cubic-bezier(.16,1,.3,1)]">
              {STEP_FIELDS[step].map((f) => {
                const meta = LABELS[f];
                const err = errors[f];
                return (
                  <div key={f}>
                    <label htmlFor={`${id}-${f}`} className="font-display text-sm font-semibold">
                      {meta.label}
                      <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${id}-${f}`}
                      name={f}
                      type={meta.type}
                      inputMode={meta.inputMode}
                      autoComplete={meta.autoComplete}
                      required
                      dir={f === "phone" || f === "email" ? "ltr" : undefined}
                      placeholder={meta.placeholder}
                      value={values[f]}
                      onChange={(e) => set(f, e.target.value)}
                      onBlur={() => blur(f)}
                      aria-invalid={Boolean(err)}
                      aria-describedby={err ? `${id}-${f}-err` : undefined}
                      className={clsx(
                        "mt-2 h-[52px] w-full rounded-2xl border bg-white px-4 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 motion-reduce:transition-none",
                        err ? "border-[#d92d20] focus:shadow-[0_0_0_4px_rgb(217_45_32/0.12)]" : "border-line focus:border-jade focus:shadow-[0_0_0_4px_rgb(3_197_149/0.15)]",
                      )}
                    />
                    {err && (
                      <p id={`${id}-${f}-err`} className="mt-1.5 text-[13px] text-[#b42318]">
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6" id={`${id}-progress`}>
              <p className="text-xs font-medium text-muted">
                <span className="sr-only">Step </span>
                {step + 1}/{total}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist" aria-hidden="true">
                <div className="bg-button h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${((step + 1) / total) * 100}%` }} />
              </div>
            </div>

            {status === "failed" && (
              <p role="alert" className="mt-4 text-[13px] text-[#b42318]">
                Something went wrong. Please try again, or email us at hello@clinicy.com.sa.
              </p>
            )}

            <div className="mt-7 flex items-center justify-end gap-3">
              {step > 0 && (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="h-[52px] cursor-pointer rounded-full px-5 font-display text-[15px] font-semibold text-ink transition-colors hover:bg-tint">
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className={buttonClass("primary", "cursor-pointer disabled:cursor-wait disabled:opacity-70")}
              >
                {step < total - 1 ? "Next" : status === "sending" ? "Sending…" : "Submit"}
                <Knob />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
