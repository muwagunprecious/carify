"use client";
import { useEffect, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";

const interests = [
  "Find Verified Cars",
  "Check Car History",
  "Hire a Car Inspector",
  "List Cars as a Dealer",
  "Become a Carify Inspector",
  "General Updates",
];
const types = ["Car Buyer", "Car Dealer", "Vehicle Inspector", "Car Enthusiast", "Other"];
const typeMap: Record<string, string> = {
  BUYER: "Car Buyer",
  DEALER: "Car Dealer",
  INSPECTOR: "Vehicle Inspector",
};

type Prefill = {
  user_type?: string;
  city?: string;
  state?: string;
};

export function WaitlistForm({ initialPrefill }: { initialPrefill?: Prefill }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);
  const [userType, setUserType] = useState(
    initialPrefill?.user_type ? typeMap[initialPrefill.user_type] ?? "" : ""
  );
  const [city, setCity] = useState(initialPrefill?.city ?? "");
  const [state, setState] = useState(initialPrefill?.state ?? "");

  useEffect(() => {
    if (initialPrefill?.user_type) setUserType(typeMap[initialPrefill.user_type] ?? "");
    if (initialPrefill?.city !== undefined) setCity(initialPrefill.city);
    if (initialPrefill?.state !== undefined) setState(initialPrefill.state);
  }, [initialPrefill]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(f.entries());
    try {
      const r = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: f.get("consent") === "on" }),
      });
      const j = await r.json();
      setResult(
        r.ok
          ? {
              ok: true,
              message: "Thanks for joining Carify. We'll keep you informed as we prepare to launch.",
              reference: j.reference,
            }
          : { ok: false, message: j.error || "Please review your details and try again." }
      );
      if (r.ok) {
        e.currentTarget.reset();
        setUserType("");
        setCity("");
        setState("");
      }
    } catch {
      setResult({ ok: false, message: "We couldn't connect. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  if (result?.ok) {
    return (
      <div className="success-card" role="status">
        <span className="success-icon">
          <Check size={20} />
        </span>
        <div>
          <h3>You’re on the list!</h3>
          <p>{result.message}</p>
          {result.reference && (
            <small>
              Your reference: <strong>{result.reference}</strong>
            </small>
          )}
        </div>
      </div>
    );
  }

  return (
    <form className="waitlist-form" onSubmit={submit}>
      <div className="form-grid">
        <Field label="Full name" required>
          <input name="full_name" autoComplete="name" placeholder="e.g. Ada Okafor" required minLength={2} maxLength={150} />
        </Field>
        <Field label="Email address" required>
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={255} />
        </Field>
        <Field label="I’m joining as" required>
          <select name="user_type" required value={userType} onChange={(e) => setUserType(e.target.value)}>
            <option value="" disabled>
              Select one
            </option>
            {types.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Most interested in" required>
          <select name="primary_interest" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {interests.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field label="Phone number" hint="Optional">
          <input type="tel" name="phone" autoComplete="tel" placeholder="+234 800 000 0000" maxLength={30} />
        </Field>
        <Field label="City" hint="Optional">
          <input name="city" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" placeholder="Lagos" maxLength={100} />
        </Field>
        <Field label="State" hint="Optional">
          <input name="state" value={state} onChange={(e) => setState(e.target.value)} autoComplete="address-level1" placeholder="Lagos State" maxLength={100} />
        </Field>
        <Field label="Country">
          <input name="country" defaultValue="Nigeria" autoComplete="country-name" maxLength={100} />
        </Field>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          I agree to receive Carify launch updates and accept the <a href="/privacy">Privacy Policy</a>.
        </span>
      </label>
      <input className="honey" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {result && !result.ok && (
        <p className="form-error" role="alert">
          {result.message}
        </p>
      )}
      <button className="button button-blue form-submit" disabled={busy}>
        {busy ? (
          <>
            <LoaderCircle className="spin" size={17} /> Joining…
          </>
        ) : (
          <>
            Join the waitlist <span>→</span>
          </>
        )}
      </button>
      <p className="form-note">Your details stay private. We’ll only use them for Carify launch updates.</p>
    </form>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
        {hint && <em>{hint}</em>}
      </span>
      <div className="control">
        {children}
      </div>
    </label>
  );
}
