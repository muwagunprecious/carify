"use client";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSearch,
  Heart,
  HelpCircle,
  MapPin,
  Search,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";
import { WaitlistModal } from "./waitlist-modal";

const categories = [
  { name: "Verified Cars", image: "/categories/verified-cars.jpg" },
  { name: "Car History", image: "/categories/car-history.jpg" },
  { name: "Inspections", image: "/categories/inspections.jpg" },
  { name: "Mileage Checks", image: "/categories/mileage.jpg" },
  { name: "Engine Checks", image: "/categories/engine.jpg" },
  { name: "Car Documents", image: "/categories/documents.jpg" },
  { name: "Tyres & Wheels", image: "/categories/tyres.jpg" },
  { name: "Diagnostics", image: "/categories/diagnostics.jpg" },
];

const promoSlides = [
  {
    eyebrow: "Coming soon from",
    brand: "CARIFY",
    titleTop: "Verified Checks & Inspections",
    titleBottom: "Join the Waitlist for Launch",
    cta: "Join Waitlist",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    eyebrow: "Preparing for launch on",
    brand: "CARIFY",
    titleTop: "Accident & Mileage History",
    titleBottom: "Get Early Access First",
    cta: "Join Waitlist",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    eyebrow: "Launching across Nigeria on",
    brand: "CARIFY",
    titleTop: "Independent Car Inspectors",
    titleBottom: "Reserve Your Spot Today",
    cta: "Join Waitlist",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=85",
  },
];

const locations = [
  { city: "Lagos", state: "Lagos State", label: "Lagos" },
  { city: "Abuja", state: "FCT", label: "Abuja" },
  { city: "Port Harcourt", state: "Rivers State", label: "Port Harcourt" },
  { city: "Ibadan", state: "Oyo State", label: "Ibadan" },
  { city: "Kano", state: "Kano State", label: "Kano" },
];

export function openWaitlistModal(user_type?: string, city?: string, state?: string) {
  window.dispatchEvent(new CustomEvent("carify-waitlist-open", { detail: { user_type, city, state } }));
}

export function WaitlistTriggerButton({
  label = "Join the waitlist",
  className = "promo-cta",
  userType,
}: {
  label?: string;
  className?: string;
  userType?: string;
}) {
  return (
    <button type="button" className={className} onClick={() => openWaitlistModal(userType)}>
      {label} <ArrowRight size={15} />
    </button>
  );
}

export function MarketHeader() {
  const [query, setQuery] = useState("");

  function search(e: React.FormEvent) {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("carify-service-search", { detail: { query } }));
    const el = document.getElementById("service-categories");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = "/#service-categories";
    }
  }

  return (
    <>
      <header className="cars-header">
        <div className="cars-top-bar">
          <div className="wrap cars-top-inner">
            <a className="cars-logo" href="/" aria-label="Carify home">
              <span className="cars-logo-frame">
                <img src="/carify-logo.jpg?v=2" alt="Carify logo" className="cars-logo-img" />
              </span>
              <span className="cars-logo-text">
                Carify<span>.ng</span>
              </span>
            </a>

            <form className="cars-search-form" onSubmit={search}>
              <div className="cars-search-box">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search planned Carify checks"
                  aria-label="Search planned Carify checks"
                />
              </div>
              <button type="submit" className="cars-go-btn">
                Go
              </button>
            </form>

            <div className="cars-top-actions">
              <button type="button" onClick={() => openWaitlistModal("DEALER")}>
                <Store size={16} />
                <span>Dealers</span>
              </button>
              <button type="button" onClick={() => openWaitlistModal("INSPECTOR")}>
                <UserRound size={16} />
                <span>Inspectors</span>
              </button>
              <button type="button" onClick={() => openWaitlistModal("BUYER")}>
                <Heart size={16} />
                <span>Join Waitlist</span>
              </button>
            </div>
          </div>
        </div>

        <nav className="cars-sub-bar" aria-label="Primary sections">
          <div className="wrap cars-sub-inner">
            <a href="/#services">
              <BadgeCheck size={15} />
              <span>Verified Cars</span>
            </a>
            <a href="/#services">
              <FileSearch size={15} />
              <span>Car History</span>
            </a>
            <a href="/#services">
              <ClipboardCheck size={15} />
              <span>Inspections</span>
            </a>
            <a href="/#how">
              <HelpCircle size={15} />
              <span>How It Works</span>
            </a>
          </div>
        </nav>
      </header>
      <WaitlistModal />
    </>
  );
}

export function HeroSearchCard() {
  const [tab, setTab] = useState<"buyer" | "partner">("buyer");
  const [mode, setMode] = useState<"service" | "location">("service");
  const [service, setService] = useState("Verified Cars");
  const [locIdx, setLocIdx] = useState(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const loc = locations[locIdx];
    openWaitlistModal(tab === "buyer" ? "BUYER" : "DEALER", loc.city, loc.state);
  }

  return (
    <form className="hero-filter-card" onSubmit={handleSubmit}>
      <h2>Join Carify early access</h2>

      <div className="filter-tabs" role="tablist">
        <button
          type="button"
          className={tab === "buyer" ? "active" : ""}
          onClick={() => setTab("buyer")}
        >
          Car Buyer
        </button>
        <button
          type="button"
          className={tab === "partner" ? "active" : ""}
          onClick={() => setTab("partner")}
        >
          Dealer / Inspector
        </button>
      </div>

      <div className="filter-radios">
        <label>
          <input
            type="radio"
            name="filter_mode"
            checked={mode === "service"}
            onChange={() => setMode("service")}
          />
          <span>By Service</span>
        </label>
        <label>
          <input
            type="radio"
            name="filter_mode"
            checked={mode === "location"}
            onChange={() => setMode("location")}
          />
          <span>By City</span>
        </label>
      </div>

      <div className="filter-select-group">
        <label className="filter-select-row">
          <ShieldCheck size={16} />
          <select
            aria-label="Choose a planned Carify service"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="Verified Cars">Verified Cars (Waitlist)</option>
            <option value="Car History">Car History Check (Waitlist)</option>
            <option value="Inspections">Physical Inspection (Waitlist)</option>
            <option value="Mileage Checks">Mileage Verification (Waitlist)</option>
          </select>
        </label>

        <label className="filter-select-row">
          <MapPin size={16} />
          <select
            aria-label="Choose city"
            value={locIdx}
            onChange={(e) => setLocIdx(Number(e.target.value))}
          >
            {locations.map((x, i) => (
              <option key={x.label} value={i}>
                {x.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" className="filter-submit-btn">
        Join Waitlist
      </button>

      <button
        type="button"
        className="filter-adv-link"
        onClick={() => openWaitlistModal("BUYER", locations[locIdx].city, locations[locIdx].state)}
      >
        Preparing for launch · Free waitlist <ArrowRight size={14} />
      </button>
    </form>
  );
}

export function PromoBanner() {
  const [active, setActive] = useState(0);
  const slide = promoSlides[active];

  function prev() {
    setActive((i) => (i === 0 ? promoSlides.length - 1 : i - 1));
  }

  function next() {
    setActive((i) => (i === promoSlides.length - 1 ? 0 : i + 1));
  }

  return (
    <section className="promo-section">
      <div className="wrap promo-shell">
        <button type="button" className="promo-arrow promo-prev" onClick={prev} aria-label="Previous slide">
          <ChevronLeft size={18} />
        </button>

        <div className="promo-banner">
          <div className="promo-left">
            <p className="promo-eyebrow">
              {slide.eyebrow} <strong>{slide.brand}</strong>
            </p>
            <h3>
              {slide.titleTop}
              <br />
              {slide.titleBottom}
            </h3>
            <button type="button" className="promo-cta" onClick={() => openWaitlistModal("BUYER")}>
              {slide.cta} <ArrowRight size={15} />
            </button>
          </div>

          <div className="promo-verified-seal" aria-hidden="true">
            <span>WAITLIST</span>
          </div>

          <div className="promo-right">
            <img src={slide.image} alt={slide.titleTop} />
          </div>
        </div>

        <button type="button" className="promo-arrow promo-next" onClick={next} aria-label="Next slide">
          <ChevronRight size={18} />
        </button>

        <div className="promo-dots" role="tablist" aria-label="Banner slides">
          {promoSlides.map((s, i) => (
            <button
              key={s.titleTop}
              type="button"
              className={i === active ? "active" : ""}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceCategories() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = (event: Event) =>
      setQuery((event as CustomEvent<{ query: string }>).detail.query.trim());
    window.addEventListener("carify-service-search", handler);
    return () => window.removeEventListener("carify-service-search", handler);
  }, []);

  const filtered = categories.filter((x) =>
    x.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="category-section" id="service-categories">
      <div className="category-inner wrap">
        <div className="section-head-row">
          <div>
            <h2>{query ? `Results for “${query}”` : "Browse Planned Carify Checks"}</h2>
            <p>
              {query
                ? `Showing ${filtered.length} planned service${filtered.length === 1 ? "" : "s"} — join the waitlist for early access.`
                : "Tap any planned service to join the waitlist before we launch."}
            </p>
          </div>
        </div>

        {filtered.length ? (
          <div className="category-grid">
            {filtered.map((item) => (
              <button
                type="button"
                className="category-card"
                key={item.name}
                onClick={() => openWaitlistModal("BUYER")}
              >
                <span className="category-tile">
                  <img src={item.image} alt={item.name} />
                </span>
                <span className="category-name">{item.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="no-category">
            <p>No planned services matched your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                window.dispatchEvent(new CustomEvent("carify-service-search", { detail: { query: "" } }));
              }}
            >
              Show all categories
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function FeaturedBentoShowcase() {
  return (
    <section className="bento-section" id="services">
      <div className="wrap">
        <div className="section-head-row">
          <div>
            <h2>Featured Carify Services</h2>
            <p>Launching soon in Nigeria — join the waitlist for early access.</p>
          </div>
        </div>

        <button
          type="button"
          className="bento-card bento-hero"
          onClick={() => openWaitlistModal("BUYER")}
        >
          <img
            src="/showcase/verified-cars.jpg"
            alt="Carify Verified Cars showcase"
            className="bento-bg"
          />
          <div className="bento-content">
            <h3>Verified Cars</h3>
            <p>Discover cars backed by transparent verification and inspection details.</p>
            <span className="bento-pill">
              Join Waitlist <ArrowRight size={14} />
            </span>
          </div>
        </button>

        <div className="bento-row">
          <button
            type="button"
            className="bento-card bento-half"
            onClick={() => openWaitlistModal("BUYER")}
          >
            <img
              src="/showcase/car-history.jpg"
              alt="Carify Car History showcase"
              className="bento-bg"
            />
            <div className="bento-content">
              <h3>Car History</h3>
              <p>Check available accident, mileage, and ownership records before paying.</p>
              <span className="bento-pill">
                Join Waitlist <ArrowRight size={14} />
              </span>
            </div>
          </button>

          <button
            type="button"
            className="bento-card bento-half"
            onClick={() => openWaitlistModal("INSPECTOR")}
          >
            <img
              src="/showcase/inspections.jpg"
              alt="Carify Independent Inspections showcase"
              className="bento-bg"
            />
            <div className="bento-content">
              <h3>Independent Inspections</h3>
              <p>Book a trusted inspector to check any car physically before you buy.</p>
              <span className="bento-pill">
                Join Waitlist <ArrowRight size={14} />
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

const timelineSteps = [
  {
    n: "01",
    icon: Heart,
    title: "Join the waitlist",
    caption: "Reserve free early access in seconds.",
  },
  {
    n: "02",
    icon: BadgeCheck,
    title: "Get launch access",
    caption: "Be first in line when we open.",
  },
  {
    n: "03",
    icon: FileSearch,
    title: "Check any car",
    caption: "Review history and book an inspector.",
  },
  {
    n: "04",
    icon: ShieldCheck,
    title: "Buy with clarity",
    caption: "Decide with verified evidence.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="steps-section" id="how">
      <div className="wrap how-shell">
        <div className="how-header">
          <div>
            <span className="how-kicker">Simple Pre-Launch Journey</span>
            <h2>How Carify Works</h2>
            <p>Four simple steps from waitlist to confident car buying.</p>
          </div>
          <button
            type="button"
            className="how-cta"
            onClick={() => openWaitlistModal("BUYER")}
          >
            Join Waitlist <ArrowRight size={15} />
          </button>
        </div>

        <div className="how-timeline">
          {timelineSteps.map(({ n, icon: Icon, title, caption }) => (
            <div className="how-node" key={n}>
              <div className="how-node-top">
                <span className="how-icon">
                  <Icon size={18} />
                </span>
                <span className="how-num">{n}</span>
              </div>
              <h3>{title}</h3>
              <p>{caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
