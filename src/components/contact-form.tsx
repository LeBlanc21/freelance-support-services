import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LoaderCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inquirySchema, profile } from "@/lib/portfolio";

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) {
      setStatus("error");
      setFeedback("Unable to send this inquiry. Please try again.");
      return;
    }
    const result = inquirySchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      consent: data.get("consent") === "on",
    });
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    if (!profile.email) {
      setStatus("error");
      setFeedback(
        "The receiving email is not configured yet. Your message has not been sent. Please return when contact details are available.",
      );
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: result.data.name,
            email: result.data.email,
            subject: result.data.subject,
            message: result.data.message,
            _subject: `Portfolio inquiry: ${result.data.subject}`,
            _template: "table",
            _honey: "",
          }),
          signal: AbortSignal.timeout(20000),
        },
      );
      const body: unknown = await response.json();
      if (
        !response.ok ||
        typeof body !== "object" ||
        body === null ||
        !("success" in body) ||
        (body.success !== true && body.success !== "true")
      )
        throw new Error("Submission not accepted");
      setStatus("success");
      setFeedback(
        "Your inquiry was accepted by the email service. Thank you for getting in touch.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setFeedback(
        "We couldn’t confirm delivery. Your message is still here; please try again or use the email link.",
      );
    }
  }
  return (
    <form onSubmit={submit} noValidate className="contact-form">
      <div className="form-row">
        <Field
          name="name"
          label="Full name"
          placeholder="Your full name"
          autoComplete="name"
          errors={errors}
        />
        <Field
          name="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          errors={errors}
        />
      </div>
      <Field
        name="subject"
        label="Subject"
        placeholder="What would you like to work on?"
        errors={errors}
      />
      <div className="form-field">
        <label htmlFor="message">
          Your message <span>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us about your project, goals, and timeline…"
          rows={6}
          maxLength={5000}
          required
          aria-invalid={Boolean(errors["message"])}
          aria-describedby={errors["message"] ? "message-error" : undefined}
        />
        {errors["message"] && (
          <p className="field-error" id="message-error">
            {errors["message"]}
          </p>
        )}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={Boolean(errors["consent"])}
          aria-describedby={errors["consent"] ? "consent-error" : undefined}
        />
        <span>
          I agree to the <Link to="/privacy">Privacy Policy</Link> and to FSS Team contacting me
          about my inquiry.
        </span>
      </label>
      {errors["consent"] && (
        <p id="consent-error" className="field-error">
          {errors["consent"]}
        </p>
      )}
      <Button type="submit" variant="secondary" size="lg" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <LoaderCircle className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Your Inquiry <ArrowUpRight />
          </>
        )}
      </Button>
      {feedback && (
        <div className={`form-feedback ${status}`} role={status === "error" ? "alert" : "status"}>
          {status === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <p>{feedback}</p>
        </div>
      )}
      <p className="form-note">No mailing lists. Just a conversation about your project.</p>
    </form>
  );
}
function Field({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  errors,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  errors: Record<string, string>;
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        maxLength={name === "email" ? 254 : name === "subject" ? 150 : 100}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <p className="field-error" id={`${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );
}
