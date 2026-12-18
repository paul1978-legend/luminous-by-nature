"use client";

import { useState } from "react";

// Enquiries are sent through Web3Forms (free) when an access key is set in
// Vercel as NEXT_PUBLIC_WEB3FORMS_KEY. Without a key, the form opens the
// visitor's email app with their details filled in, so it still works.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const ENQUIRY_EMAIL = "luminousbynature.com.au@gmail.com";

const OCCASIONS = [
  "Birthday",
  "Hens celebration",
  "Friends' gathering",
  "Small corporate group",
  "Retreat",
  "Other",
];

type Status = "idle" | "sending" | "sent" | "error" | "need_venue";

const inputClass =
  "w-full rounded-xl border border-[#E2D9C6] bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D4A017]";

const labelClass = "block text-sm font-medium text-gray-700 mb-2";

export default function PrivateEnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Spam trap: real people never tick this hidden box.
    if (data.get("botcheck")) return;

    const venue = String(data.get("venue") || "").trim();
    const findVenue = Boolean(data.get("find_venue"));
    if (!venue && !findVenue) {
      setStatus("need_venue");
      return;
    }
    setStatus("idle");

    const fields: [string, string][] = [
      ["Name", String(data.get("name") || "")],
      ["Email", String(data.get("email") || "")],
      ["Phone", String(data.get("phone") || "")],
      ["Occasion", String(data.get("occasion") || "")],
      ["Group size", String(data.get("group_size") || "")],
      ["Preferred date", String(data.get("preferred_date") || "")],
      ["Other dates", String(data.get("other_dates") || "")],
      ["Venue suggestion", venue],
      ["Please find a venue", findVenue ? "Yes" : "No"],
      ["Suburb", String(data.get("suburb") || "")],
      ["Message", String(data.get("message") || "")],
    ];

    const name = String(data.get("name") || "");
    const subject = `Private workshop enquiry from ${name}`;

    if (!WEB3FORMS_KEY) {
      const body = fields.map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: "Luminous By Nature website",
          replyto: String(data.get("email") || ""),
          ...Object.fromEntries(fields),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm max-w-2xl mx-auto">
        <p className="font-serif text-2xl mb-3">Thank you!</p>
        <p className="text-gray-700">
          We&apos;ve got your enquiry and will be in touch soon to plan your
          workshop.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 md:p-10 shadow-sm max-w-2xl mx-auto text-left space-y-6"
    >
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Your name *</label>
          <input id="name" name="name" required autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>Phone (optional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="occasion" className={labelClass}>Occasion *</label>
          <select id="occasion" name="occasion" required defaultValue="" className={inputClass}>
            <option value="" disabled>Choose one</option>
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="group_size" className={labelClass}>Number of people *</label>
          <select id="group_size" name="group_size" required defaultValue="" className={inputClass}>
            <option value="" disabled>Up to 8</option>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="preferred_date" className={labelClass}>Preferred date *</label>
          <input id="preferred_date" name="preferred_date" type="date" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="other_dates" className={labelClass}>Other dates that suit (optional)</label>
          <input id="other_dates" name="other_dates" placeholder="e.g. any Saturday in March" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="venue" className={labelClass}>Venue suggestion</label>
        <input
          id="venue"
          name="venue"
          placeholder="e.g. a function room, community hall or café you like"
          className={inputClass}
        />
        <label className="flex items-center gap-3 mt-3 text-sm text-gray-700">
          <input type="checkbox" name="find_venue" className="h-4 w-4 accent-[#D4A017]" />
          Not sure yet, please find a venue for us
        </label>
        {status === "need_venue" && (
          <p className="text-sm text-red-700 mt-2">
            Please type a venue suggestion, or tick the box and we&apos;ll find one.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="suburb" className={labelClass}>Your suburb *</label>
        <input id="suburb" name="suburb" required placeholder="e.g. Maroochydore" className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Anything else we should know? (optional)</label>
        <textarea id="message" name="message" rows={4} className={inputClass} />
      </div>

      <p className="text-sm text-gray-600">
        Ages 13 to 17 are welcome with a parent or guardian.
      </p>

      {status === "error" && (
        <p className="text-sm text-red-700">
          Sorry, that didn&apos;t send. Please email us at {ENQUIRY_EMAIL}.
        </p>
      )}

      <div className="text-center">
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Send Enquiry"}
        </button>
      </div>
    </form>
  );
}
