"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";

interface ContactFormProps {
  defaultInquiryType?: "support" | "partner" | "deletion";
  heading?: string;
}

export function ContactForm({ defaultInquiryType = "support", heading }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(
    defaultInquiryType === "partner"
      ? "Local Business Partnership Inquiry"
      : defaultInquiryType === "deletion"
        ? "Account Deletion Request"
        : ""
  );
  const [inquiryType, setInquiryType] = useState(defaultInquiryType);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (subject.trim().length < 3) {
      setStatus("error");
      setFeedback("Please provide a short subject line.");
      return;
    }
    if (message.trim().length < 10) {
      setStatus("error");
      setFeedback("Please describe your message or inquiry in at least 10 characters.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          inquiryType,
          message: message.trim(),
          _website: honeypot,
          _startedAt: startedAt,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string; referenceId?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your message right now. Please try again.");
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setFeedback(data.message || "Your message has been received. Our team will respond shortly.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please check your connection and try again.");
    }
  };

  return (
    <div className="rounded-3xl border border-[#F0E4DC] bg-white p-6 shadow-[0_8px_30px_rgba(21,21,21,0.05)] sm:p-8">
      {heading ? <h2 className="mb-5 text-2xl font-extrabold text-[#151515]">{heading}</h2> : null}

      {status === "success" ? (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-[#218B45]/30 bg-[#218B45]/10 p-4 text-sm text-[#151515]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#218B45]" aria-hidden="true" />
          <div>
            <p className="font-bold text-[#218B45]">Message Submitted</p>
            <p className="mt-1 text-[#151515]">{feedback}</p>
            {referenceId ? (
              <p className="mt-1 font-mono text-xs text-[#686868]">Reference ID: {referenceId}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {status === "error" && feedback ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Spam protection honeypot (hidden from human visitors & screen readers) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="_website">Leave this field empty</label>
          <input
            id="_website"
            name="_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-bold text-[#151515]">
              Full Name <span className="text-[#FF6B00]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#151515] placeholder:text-[#686868]/60 focus:border-[#FF6B00] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-bold text-[#151515]">
              Email Address <span className="text-[#FF6B00]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={180}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#151515] placeholder:text-[#686868]/60 focus:border-[#FF6B00] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-bold text-[#151515]">
              Inquiry Type
            </label>
            <select
              id="contact-topic"
              name="inquiryType"
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value as "support" | "partner" | "deletion")}
              className="w-full rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#151515] focus:border-[#FF6B00] focus:bg-white focus:outline-none"
            >
              <option value="support">Customer Support &amp; General Inquiry</option>
              <option value="partner">Local Business Partnership</option>
              <option value="deletion">Account Deletion Request</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-bold text-[#151515]">
              Subject <span className="text-[#FF6B00]">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              maxLength={140}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#151515] placeholder:text-[#686868]/60 focus:border-[#FF6B00] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-bold text-[#151515]">
            Message <span className="text-[#FF6B00]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share details about your question, order issue, store category & area, or account deletion request..."
            className="w-full rounded-xl border border-[#F0E4DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#151515] placeholder:text-[#686868]/60 focus:border-[#FF6B00] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,107,0,0.22)] transition-all hover:bg-[#E95400] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "submitting" ? "Sending Message..." : "Send Message"}</span>
        </button>
      </form>
    </div>
  );
}
