import { useId, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CONTACT_ENDPOINT } from "@/lib/config";

/** Indian mobile number: optional +91 / 0 prefix, then 10 digits starting 6–9. */
const INDIAN_MOBILE = /^(?:\+91|0)?[6-9]\d{9}$/;

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || INDIAN_MOBILE.test(v.replace(/[\s-]/g, "")),
      "Please enter a valid Indian mobile number, or leave this blank.",
    ),
  message: z
    .string()
    .trim()
    .min(20, "Please write a little more (at least 20 characters).")
    .max(2000, "Please keep your message under 2,000 characters."),
});

export type ContactValues = z.infer<typeof schema>;
type Status = "idle" | "submitting" | "success" | "error";

/** White surface in light mode, the dark card surface in dark mode. */
const PANEL = "rounded-[1.5rem] border border-border bg-card text-foreground";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium text-foreground"
      >
        {label}
        {optional && (
          <span className="text-xs font-normal text-muted-foreground">
            Optional
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const control = (invalid: boolean) =>
  `block w-full rounded-[0.625rem] border bg-background px-4 text-[0.9375rem] text-foreground placeholder:text-muted-foreground/80 transition-[border-color,box-shadow] duration-200 hover:border-foreground/30 focus:outline-none focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_22%,transparent)] dark:bg-background/70 ${
    invalid ? "border-destructive" : "border-input"
  }`;

/**
 * General enquiry form, shared by the homepage and /contact. Only a heading, labelled fields
 * and a submit button; page layouts place it.
 *
 * Submission: POST JSON { name, email, phone?, message } to VITE_PENNYX_CONTACT_ENDPOINT.
 * A success state is only shown for a 2xx response. With no endpoint configured the button
 * stays disabled (its reason is given to assistive technology) and nothing is sent. This is
 * NOT connected to the signed-in customer support-ticket API.
 */
export function ContactForm({
  endpoint = CONTACT_ENDPOINT,
  size = "default",
  className = "",
}: {
  endpoint?: string | null;
  size?: "default" | "large";
  className?: string;
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const configured = Boolean(endpoint);
  const large = size === "large";
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = async ({ phone, ...rest }: ContactValues) => {
    if (!endpoint) return;
    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(phone ? { ...rest, phone } : rest),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const pad = large ? "p-6 sm:p-10 lg:p-12" : "p-6 sm:p-9 lg:p-10";
  // A section heading (h2) sits above it on the homepage; on /contact the page h1 does.
  const Title = large ? "h2" : "h3";
  const titleClass = `font-display font-semibold tracking-[-0.02em] text-foreground ${large ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl"}`;

  if (status === "success") {
    return (
      <div role="status" className={`${PANEL} ${pad} ${className}`}>
        <p className={titleClass}>Thank you — your message has been sent.</p>
        <p className="mt-2 text-muted-foreground">
          We have received your enquiry.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 min-h-11 text-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Send another message
        </button>
      </div>
    );
  }

  const disabled = !configured || status === "submitting";
  const reg = (name: keyof ContactValues) => ({
    ...register(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-labelledby={`${id}-title`}
      className={`${PANEL} ${pad} ${className}`}
    >
      <Title id={`${id}-title`} className={titleClass}>
        Send us a message
      </Title>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id={`${id}-name`} label="Name" error={errors.name?.message}>
            <input
              id={`${id}-name`}
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              className={`${control(Boolean(errors.name))} h-12`}
              {...reg("name")}
            />
          </Field>
        </div>
        <Field
          id={`${id}-email`}
          label="Email address"
          error={errors.email?.message}
        >
          <input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`${control(Boolean(errors.email))} h-12`}
            {...reg("email")}
          />
        </Field>
        <Field
          id={`${id}-phone`}
          label="Phone number"
          optional
          error={errors.phone?.message}
        >
          <input
            id={`${id}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 10-digit mobile number"
            className={`${control(Boolean(errors.phone))} h-12`}
            {...reg("phone")}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field
            id={`${id}-message`}
            label="Message"
            error={errors.message?.message}
          >
            <textarea
              id={`${id}-message`}
              rows={large ? 7 : 5}
              placeholder="How can we help?"
              className={`${control(Boolean(errors.message))} resize-y py-3 leading-relaxed ${large ? "min-h-44" : "min-h-36"}`}
              {...reg("message")}
            />
          </Field>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={disabled}
          aria-describedby={!configured ? `${id}-unavailable` : undefined}
          className="inline-flex h-12 items-center justify-center rounded-[0.75rem] bg-primary px-7 text-[0.9375rem] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:bg-primary disabled:active:scale-100 dark:text-primary-foreground"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        {/* No visible banner: the reason the button is unavailable is announced only. */}
        {!configured && (
          <span id={`${id}-unavailable`} className="sr-only">
            Online sending is not available yet. Please call or email us
            instead.
          </span>
        )}
        <div aria-live="polite" className="text-sm">
          {status === "error" && (
            <p className="text-destructive">
              Your message could not be sent. Please try again later.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
