"use client";

import React, { useEffect, useState } from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { COLLABORATION_CATEGORIES, NASHIVRA_BRAND } from "@/data/nashivra";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp";

interface SubmissionResult {
  referenceId: string;
  deliveredVia: "webhook" | "email" | "validated";
  whatsappUrl: string;
}

export function EnquirySection({
  selectedCategory,
}: {
  selectedCategory?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [category, setCategory] = useState<string>(
    COLLABORATION_CATEGORIES[0].title
  );
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
      setResult(null);
      setError(null);
    }
  }, [selectedCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedOrg = organization.trim();
    const trimmedMessage = message.trim();

    if (honeypot.trim() !== "") {
      setResult({
        referenceId: "NSH-ACK",
        deliveredVia: "validated",
        whatsappUrl: NASHIVRA_BRAND.whatsapp.href,
      });
      return;
    }
    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setError("Please share at least a brief message (10+ characters).");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          organization: trimmedOrg,
          category,
          message: trimmedMessage,
          companyWebsite: honeypot,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        deliveredVia?: "webhook" | "email" | "validated";
        whatsappUrl?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to submit right now. Please try again.");
        return;
      }

      const referenceId = data.referenceId || "NSH-ACK";
      const whatsappUrl =
        data.whatsappUrl ||
        buildWhatsAppEnquiryUrl({
          referenceId,
          name: trimmedName,
          email: trimmedEmail,
          organization: trimmedOrg || undefined,
          category,
          message: trimmedMessage,
        });

      setResult({
        referenceId,
        deliveredVia: data.deliveredVia || "validated",
        whatsappUrl,
      });

      const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.assign(whatsappUrl);
      }
    } catch {
      setError("Network error while submitting. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    const summary = [
      `Reference: ${result?.referenceId ?? "NSH"}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Organisation: ${organization.trim() || "N/A"}`,
      `Area: ${category}`,
      `Message: ${message.trim()}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="relative w-full overflow-hidden bg-testimonials-gradient py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <div className="rounded-[28px] sm:rounded-[34px] border border-white/55 bg-[#04142d]/85 backdrop-blur-md p-6 sm:p-10 lg:p-12 shadow-[0_22px_54px_rgba(0,0,0,0.48)]">
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] mb-3">
              DIRECT ENQUIRY
            </p>
            <Heading
              level={2}
              className="font-display font-normal text-[#feffff] text-3xl sm:text-5xl leading-[1.08] tracking-[-0.02em] mb-4"
            >
              Connect with <span className="font-bold">Nashivra.</span>
            </Heading>
            <p className="font-mono-tech text-sm sm:text-[17px] text-[#feffff]/90 leading-[1.68] mb-8 max-w-2xl">
              Submit a software project, campus workshop, or partnership brief
              below to open WhatsApp ({NASHIVRA_BRAND.whatsapp.display}) with
              all your details pre-filled.
            </p>

            {result ? (
              <div className="rounded-[24px] sm:rounded-[26px] border border-white/55 bg-[#081f3e]/85 p-6 sm:p-8 font-mono-tech text-[#feffff] space-y-4">
                <p className="text-base sm:text-lg font-bold uppercase m-0 text-[#b4e3ef]">
                  Enquiry Prepared · {result.referenceId}
                </p>
                <p className="text-sm sm:text-base leading-relaxed m-0">
                  Thank you, {name}. Your {category.toLowerCase()} enquiry is
                  ready for Nashivra WhatsApp ({NASHIVRA_BRAND.whatsapp.display}
                  ). If WhatsApp did not open automatically, continue below:
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-[#006eef] hover:bg-[#147df7] transition-colors text-[#feffff] text-xs sm:text-sm font-medium uppercase tracking-wider px-5 py-3 rounded-[7.56px] no-underline"
                  >
                    CONTINUE ON WHATSAPP ({NASHIVRA_BRAND.whatsapp.display})
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center justify-center border border-[#b4e3ef]/70 bg-white/10 hover:bg-white/15 transition-colors px-5 py-3 rounded-[7.56px] text-xs sm:text-sm uppercase text-[#feffff] cursor-pointer"
                  >
                    {copied ? "Brief Copied" : "Copy Brief"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setError(null);
                      setName("");
                      setEmail("");
                      setOrganization("");
                      setMessage("");
                    }}
                    className="inline-flex items-center justify-center border border-white/50 px-5 py-3 rounded-[7.56px] text-xs sm:text-sm uppercase text-[#feffff] hover:bg-white/10 cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Leave this blank</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-mono-tech text-xs sm:text-[13px] uppercase tracking-wider text-[#feffff] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[12px] border border-white/40 bg-[#041229]/80 px-4 py-3.5 font-mono-tech text-base text-[#feffff] placeholder:text-white/45 focus:border-[#b4e3ef] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-mono-tech text-xs sm:text-[13px] uppercase tracking-wider text-[#feffff] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[12px] border border-white/40 bg-[#041229]/80 px-4 py-3.5 font-mono-tech text-base text-[#feffff] placeholder:text-white/45 focus:border-[#b4e3ef] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-org"
                      className="block font-mono-tech text-xs sm:text-[13px] uppercase tracking-wider text-[#feffff] mb-2"
                    >
                      Organisation / School / College
                    </label>
                    <input
                      id="enquiry-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-[12px] border border-white/40 bg-[#041229]/80 px-4 py-3.5 font-mono-tech text-base text-[#feffff] placeholder:text-white/45 focus:border-[#b4e3ef] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-category"
                      className="block font-mono-tech text-xs sm:text-[13px] uppercase tracking-wider text-[#feffff] mb-2"
                    >
                      Collaboration Area
                    </label>
                    <select
                      id="enquiry-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-[12px] border border-white/40 bg-[#041229]/95 px-4 py-3.5 font-mono-tech text-base text-[#feffff] focus:border-[#b4e3ef] focus:outline-none"
                    >
                      {COLLABORATION_CATEGORIES.map((cat) => (
                        <option
                          key={cat.title}
                          value={cat.title}
                          className="bg-[#041229]"
                        >
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-mono-tech text-xs sm:text-[13px] uppercase tracking-wider text-[#feffff] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your idea, software need, or educational initiative..."
                    className="w-full rounded-[12px] border border-white/40 bg-[#041229]/80 px-4 py-3.5 font-mono-tech text-base text-[#feffff] placeholder:text-white/45 focus:border-[#b4e3ef] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="font-mono-tech text-sm text-[#b4e3ef] m-0"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center bg-[#006eef] hover:bg-[#147df7] active:bg-[#005ed1] disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-[#feffff] font-mono-tech text-sm sm:text-base font-medium uppercase tracking-wider px-8 py-3.5 rounded-[7.56px] cursor-pointer"
                  >
                    {isSubmitting
                      ? "OPENING WHATSAPP..."
                      : "SEND VIA WHATSAPP"}
                  </button>
                  <span className="font-mono-tech text-xs sm:text-sm text-[#feffff]/75">
                    Redirects to {NASHIVRA_BRAND.whatsapp.display} with all
                    entered details.
                  </span>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
