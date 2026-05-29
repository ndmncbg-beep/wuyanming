"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const initialErrors: Record<string, string> = {};

export function B2BInquiryForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>(initialErrors);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const nextErrors: Record<string, string> = {};

    if (String(data.name || "").trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || "").trim())) {
      nextErrors.email = "Please enter a valid business email.";
    }
    if (!/^\+?[0-9][0-9\s().-]{6,24}$/.test(String(data.phone || "").trim())) {
      nextErrors.phone = "Please enter a valid international phone number.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Please complete all required fields before submitting.");
      return;
    }

    setStatus("submitting");
    setMessage("Submitting your inquiry...");

    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      form.reset();
      setStatus("success");
      setMessage("Thank you. Your inquiry has been submitted successfully.");
    } else {
      setStatus("error");
      setMessage("Submission failed. Please try again or email us directly.");
    }
  }

  return (
    <form className="b2b-form" onSubmit={onSubmit} noValidate>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" />
      <Field label="Name" name="name" required placeholder="Your full name" error={errors.name} />
      <Field label="Email" name="email" required type="email" placeholder="name@company.com" error={errors.email} />
      <Field label="Phone / WhatsApp" name="phone" required type="tel" placeholder="+1 555 123 4567" error={errors.phone} />
      <Field label="Company Name" name="company" placeholder="Your company name" />
      <Field label="Country / Region" name="country" placeholder="United States, Germany, Australia..." />
      <Field label="Product Requirement" name="requirement" placeholder="Aluminum die casting parts, CNC machining parts..." />
      <label className="b2b-field full">
        <span>Message</span>
        <textarea name="message" rows={6} placeholder="Material, quantity, surface finish, drawings, target delivery market..." />
      </label>
      {message ? <div className={`form-alert ${status}`}>{message}</div> : null}
      <button className="button" disabled={status === "submitting"} type="submit">
        {status === "submitting" ? "Submitting..." : "Submit Inquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  required = false,
  type = "text",
  error
}: {
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  error?: string;
}) {
  return (
    <label className="b2b-field">
      <span>
        {label} {required ? <strong>*</strong> : null}
      </span>
      <input name={name} type={type} placeholder={placeholder} required={required} />
      <em>{error || ""}</em>
    </label>
  );
}
