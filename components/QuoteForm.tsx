"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { Check, Copy, Phone, Send } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const MAX_PHOTOS = 5;
const MAX_BYTES = 10 * 1024 * 1024;

type Errors = Partial<Record<"name" | "phone" | "email" | "service" | "propertyType" | "photos", string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed" }
  | { kind: "email"; href: string; text: string };

export function QuoteForm() {
  const params = useSearchParams();
  const presetService = services.find((s) => s.slug === params.get("service"))?.name ?? "";
  const type = params.get("type");
  const presetType = type === "residential" ? "Residential" : type === "commercial" ? "Commercial" : "";
  // Remount when the preset changes so the default values update.
  return <Form key={`${presetService}|${presetType}`} presetService={presetService} presetType={presetType} />;
}

function Form({ presetService, presetType }: { presetService: string; presetType: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const photos = data.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);

    const next: Errors = {};
    if (!get("name")) next.name = "Enter your name.";
    if (get("phone").replace(/\D/g, "").length < 10) next.phone = "Enter a phone number with area code.";
    if (get("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email")))
      next.email = "Enter a valid email address, or leave it blank.";
    if (!get("service")) next.service = "Choose the service you need.";
    if (!get("propertyType")) next.propertyType = "Choose residential or commercial.";
    if (photos.length > MAX_PHOTOS) next.photos = `Choose up to ${MAX_PHOTOS} photos.`;
    else if (photos.some((f) => f.size > MAX_BYTES)) next.photos = "Each photo must be under 10 MB.";
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (endpoint) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        setStatus({ kind: res.ok ? "sent" : "failed" });
      } catch {
        setStatus({ kind: "failed" });
      }
      return;
    }

    const text = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email") || "Not provided"}`,
      `Service needed: ${get("service")}`,
      `Property type: ${get("propertyType")}`,
      `Property address: ${get("address") || "Not provided"}`,
      "",
      "Project details:",
      get("details") || "Not provided",
      ...(photos.length ? ["", `Photos to attach: ${photos.map((f) => f.name).join(", ")}`] : []),
    ].join("\r\n");
    const subject = `Estimate request: ${get("service")} (${get("propertyType")})`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setCopied(false);
    setStatus({ kind: "email", href, text });
    window.location.href = href;
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="border-l-8 border-action-500 bg-paper p-8">
        <Check className="h-10 w-10 text-brand-600" aria-hidden="true" />
        <h3 className="mt-3 text-3xl">Request sent</h3>
        <p className="mt-2 leading-relaxed">Thank you. If your job is urgent, call us at {site.phone}.</p>
      </div>
    );
  }

  const describe = (key: keyof Errors) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const error = (key: keyof Errors) =>
    errors[key] && (
      <p id={`${key}-error`} className="mt-1.5 text-sm font-semibold text-[#b3261e]">
        {errors[key]}
      </p>
    );
  const label = "mb-1.5 block text-sm font-bold";
  const optional = <span className="font-normal text-muted"> (optional)</span>;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>
          Full name
        </label>
        <input id="name" name="name" autoComplete="name" required className="field" {...describe("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone number
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required className="field" {...describe("phone")} />
        {error("phone")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="email" className={label}>
          Email address{optional}
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className="field" {...describe("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="service" className={label}>
          Service needed
        </label>
        <select id="service" name="service" required defaultValue={presetService} className="field" {...describe("service")}>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>Multiple services / not sure</option>
        </select>
        {error("service")}
      </div>
      <fieldset aria-describedby={errors.propertyType ? "propertyType-error" : undefined}>
        <legend className={label}>Residential or commercial</legend>
        <div className="grid grid-cols-2 gap-2">
          {["Residential", "Commercial"].map((option) => (
            <label key={option} className="relative">
              <input type="radio" name="propertyType" value={option} defaultChecked={presetType === option} className="peer sr-only" />
              <span className="flex h-[3.1rem] cursor-pointer items-center justify-center rounded-sm border border-[#8b9aa8] text-sm font-bold peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-action-500">
                {option}
              </span>
            </label>
          ))}
        </div>
        {error("propertyType")}
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="address" className={label}>
          Property address{optional}
        </label>
        <input id="address" name="address" autoComplete="street-address" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="details" className={label}>
          Project details{optional}
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          maxLength={1500}
          className="field"
          placeholder="What needs cleaning, rough size, any stains or problem areas"
        />
      </div>
      <div className="min-w-0 sm:col-span-2">
        <label htmlFor="photos" className={label}>
          Photos{optional}
        </label>
        <input
          id="photos"
          name="photos"
          type="file"
          accept="image/*"
          multiple
          className="field cursor-pointer file:mr-4 file:rounded-sm file:border-0 file:bg-navy-900 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
          {...describe("photos")}
        />
        {!endpoint && (
          <p className="mt-1.5 text-sm text-muted">
            Photos can&rsquo;t be attached automatically. Attach them in your email app before you press Send.
          </p>
        )}
        {error("photos")}
      </div>

      <div className="min-w-0 sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary w-full cursor-pointer disabled:opacity-60">
          <Send className="h-5 w-5 shrink-0" aria-hidden="true" />
          {status.kind === "sending" ? "Sending" : "Request My Free Estimate"}
        </button>
        {!endpoint && <p className="mt-2 text-center text-sm text-muted">This opens your email app with your details filled in.</p>}

        <div role="status" aria-live="polite">
          {status.kind === "failed" && (
            <p className="mt-4 border-l-4 border-[#b3261e] bg-paper p-4 font-semibold">
              Your request did not go through. Please try again or call {site.phone}.
            </p>
          )}
          {status.kind === "email" && (
            <div className="mt-5 border-l-8 border-action-500 bg-paper p-5">
              <p className="font-display text-2xl font-bold uppercase">One more step: press Send</p>
              <p className="mt-1 leading-relaxed">
                Your request is not sent until you send the email. If no email app opened, copy your request and email it to{" "}
                <span className="break-all font-bold">{site.email}</span>, or call us.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  className="btn btn-outline min-h-11 cursor-pointer text-sm"
                  onClick={() =>
                    navigator.clipboard?.writeText(status.text).then(
                      () => setCopied(true),
                      () => setCopied(false),
                    )
                  }
                >
                  <Copy className="h-4 w-4" aria-hidden="true" /> {copied ? "Copied" : "Copy request"}
                </button>
                <a href={status.href} className="btn btn-outline min-h-11 text-sm">
                  Open email again
                </a>
                <a href={site.phoneHref} className="btn btn-dark min-h-11 text-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
