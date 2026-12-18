import { ChevronDown } from "lucide-react";
import {
  FeaturedBentoShowcase,
  HeroSearchCard,
  HowItWorksSection,
  MarketHeader,
  PromoBanner,
  ServiceCategories,
} from "../components/marketplace";

const faqs = [
  {
    q: "Is Carify selling cars right now?",
    a: "Not yet—Carify is currently in pre-launch, and you can join the waitlist for early access.",
  },
  {
    q: "What is Carify?",
    a: "Carify is a vehicle verification, car history, and independent inspection platform launching for used car buyers in Nigeria.",
  },
  {
    q: "Can I hire an inspector before buying a car?",
    a: "Independent physical inspections are planned for launch—join the waitlist to be notified first.",
  },
  {
    q: "Can dealers and inspectors join?",
    a: "Yes, select Car Dealer or Vehicle Inspector in the waitlist popup to register early.",
  },
  {
    q: "Is joining the waitlist free?",
    a: "Joining the waitlist is completely free and comes with zero obligation.",
  },
];

export default function Home() {
  return (
    <>
      <MarketHeader />
      <main id="top" className="cars-page">
        <section className="cars-hero">
          <div className="wrap cars-hero-inner">
            <HeroSearchCard />

            <div className="cars-hero-headline">
              <h1>
                <span>COMING SOON TO NIGERIA</span>
                <span>VERIFY YOUR NEXT CAR</span>
                <span>JOIN THE WAITLIST</span>
              </h1>
            </div>
          </div>
        </section>

        <PromoBanner />

        <ServiceCategories />

        <FeaturedBentoShowcase />

        <HowItWorksSection />

        <section className="faq-section" id="faq">
          <div className="wrap faq-card">
            <div className="section-head-row">
              <div>
                <h2>Frequently Asked Questions</h2>
                <p>Quick answers about Carify before we launch.</p>
              </div>
            </div>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <details key={f.q} className="faq-item" open={i === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <ChevronDown size={16} />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="cars-footer">
        <div className="wrap footer-bar">
          <a className="cars-logo" href="#top">
            <span className="cars-logo-frame">
              <img src="/carify-logo.jpg?v=2" alt="Carify logo" className="cars-logo-img" />
            </span>
            <span className="cars-logo-text">
              Carify<span>.ng</span>
            </span>
          </a>
          <div className="footer-nav">
            <a href="/vehicle-verification">Verification</a>
            <a href="/car-history">Car History</a>
            <a href="/inspectors">Inspectors</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
          <span className="footer-copy">© 2026 Carify · Waitlist Open</span>
        </div>
      </footer>
    </>
  );
}
