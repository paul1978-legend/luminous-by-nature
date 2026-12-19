"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Pages with their own form, where the popup would get in the way.
const NO_POPUP_PAGES = ["/private-workshops", "/contact"];

export default function NewsletterPopup() {

  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const blockedPage = NO_POPUP_PAGES.includes(pathname);

  useEffect(() => {

    const dismissed =
      localStorage.getItem("newsletterDismissed");

    if (dismissed || blockedPage) return;

    const timer = setTimeout(() => {
      setOpen(true);
    }, 12000);

    // If the visitor starts filling in any form, don't interrupt them.
    function onFocus(e: FocusEvent) {
      const el = e.target as HTMLElement | null;
      if (el && el.closest("input, textarea, select")) {
        clearTimeout(timer);
      }
    }
    document.addEventListener("focusin", onFocus);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("focusin", onFocus);
    };

  }, [blockedPage]);

  function closePopup() {
    localStorage.setItem(
      "newsletterDismissed",
      "true"
    );

    setOpen(false);
  }

  if (!open || blockedPage) return null;

  return (

    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={closePopup}
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#F5F1E8] rounded-3xl shadow-2xl p-6 md:p-10 w-full max-w-2xl overflow-y-auto max-h-[90vh]">

        {/* CLOSE BUTTON */}
        <button
          onClick={closePopup}
          aria-label="Close"
          className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-2xl text-gray-500 hover:text-black"
        >
          ×
        </button>

        {/* MAILERLITE FORM */}
        <div
          className="ml-embedded"
          data-form="MqRJlj"
        ></div>

      </div>

    </div>

  );

}