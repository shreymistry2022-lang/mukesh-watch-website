"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [watchType, setWatchType] = useState("Mechanical Watch (Manual / Automatic)");
  const [problemDescription, setProblemDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const whatsappFallbackHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Mukesh Watch,\nName: ${name || "-"}\nPhone: ${phone || "-"}\nWatch Type: ${watchType}\nIssue: ${problemDescription || "Watch repair enquiry"}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid phone number.");
      return;
    }
    if (problemDescription.trim().length < 5) {
      setStatus("error");
      setErrorMsg("Please briefly describe the watch problem or enquiry.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          watchType,
          problemDescription: problemDescription.trim(),
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(
          data.error ||
            "Enquiry could not be submitted. Please send via WhatsApp or call us."
        );
        return;
      }

      trackEvent("contact_form_submit", { watch_type: watchType });
      setStatus("success");
      setName("");
      setPhone("");
      setProblemDescription("");
    } catch {
      setStatus("error");
      setErrorMsg(
        "Network error while sending your enquiry. You can send the same details directly on WhatsApp below."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-medium tracking-wider text-[#202020] uppercase"
        >
          Your Name <span className="text-[#A78B60]">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="mt-2 w-full border border-[#E8E5DE] bg-white px-4 py-3 text-sm text-[#202020] placeholder:text-[#77746E]/60 focus:border-[#A78B60] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="block text-xs font-medium tracking-wider text-[#202020] uppercase"
        >
          Phone Number <span className="text-[#A78B60]">*</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 ..."
          className="mt-2 w-full border border-[#E8E5DE] bg-white px-4 py-3 text-sm text-[#202020] placeholder:text-[#77746E]/60 focus:border-[#A78B60] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-watch-type"
          className="block text-xs font-medium tracking-wider text-[#202020] uppercase"
        >
          Watch Type <span className="text-[#A78B60]">*</span>
        </label>
        <select
          id="contact-watch-type"
          value={watchType}
          onChange={(e) => setWatchType(e.target.value)}
          className="mt-2 w-full border border-[#E8E5DE] bg-white px-4 py-3 text-sm text-[#202020] focus:border-[#A78B60] focus:outline-none"
        >
          <option value="Mechanical Watch (Manual / Automatic)">
            Mechanical Watch (Manual / Automatic)
          </option>
          <option value="Analog Wristwatch">Analog Wristwatch</option>
          <option value="Vintage / Heirloom Watch">
            Vintage / Heirloom Watch
          </option>
          <option value="Watch Sales Enquiry">Watch Sales Enquiry</option>
          <option value="Other (Non-Digital)">Other (Non-Digital)</option>
        </select>
        <p className="mt-1.5 text-[11px] text-[#77746E]">
          Note: We repair mechanical and analog wristwatches, not digital watches.
        </p>
      </div>

      <div>
        <label
          htmlFor="contact-problem"
          className="block text-xs font-medium tracking-wider text-[#202020] uppercase"
        >
          Problem Description <span className="text-[#A78B60]">*</span>
        </label>
        <textarea
          id="contact-problem"
          rows={4}
          required
          value={problemDescription}
          onChange={(e) => setProblemDescription(e.target.value)}
          placeholder="Describe what happened or what you are looking for..."
          className="mt-2 w-full border border-[#E8E5DE] bg-white px-4 py-3 text-sm text-[#202020] placeholder:text-[#77746E]/60 focus:border-[#A78B60] focus:outline-none"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Your enquiry has been received by Mukesh Watch. We will get back to
            you soon, or you can call {SITE_CONFIG.phoneDisplay} for immediate
            assistance.
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#27272A] disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{status === "submitting" ? "Sending..." : "Send Enquiry"}</span>
        </button>

        <a
          href={whatsappFallbackHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", { location: "contact_form_whatsapp" })
          }
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-xs font-medium tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Send via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
