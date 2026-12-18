"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { WaitlistForm } from "./waitlist-form";

type PrefillDetail = {
  user_type?: string;
  city?: string;
  state?: string;
};

export function WaitlistModal() {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<PrefillDetail>({});

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<PrefillDetail>).detail ?? {};
      setPrefill(detail);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("carify-waitlist-open", onOpen);
    window.addEventListener("carify-waitlist-prefill", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("carify-waitlist-open", onOpen);
      window.removeEventListener("carify-waitlist-prefill", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="waitlist-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="waitlist-modal-card">
        <button
          type="button"
          className="waitlist-modal-close"
          onClick={() => setOpen(false)}
          aria-label="Close waitlist popup"
        >
          <X size={20} />
        </button>

        <div className="waitlist-modal-head">
          <div className="waitlist-modal-brand">
            <span className="waitlist-modal-logo-frame">
              <img src="/carify-logo.jpg?v=2" alt="Carify" />
            </span>
            <span>Early Access</span>
          </div>
          <h2 id="waitlist-modal-title">
            Join the <span>Carify</span> Waitlist
          </h2>
          <p>Get notified first when verified cars, history checks, and inspections launch.</p>
        </div>

        <WaitlistForm initialPrefill={prefill} />
      </div>
    </div>
  );
}
