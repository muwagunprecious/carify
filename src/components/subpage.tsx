import { ArrowRight, Check } from "lucide-react";
import { MarketHeader, WaitlistTriggerButton } from "./marketplace";

type PageData = {
  eyebrow: string;
  title: string;
  lead: string;
  sections: { title: string; text: string; items?: string[] }[];
};

export function InfoPage({ data }: { data: PageData }) {
  return (
    <>
      <MarketHeader />
      <main className="subpage cars-page">
        <section className="subpage-hero">
          <div className="wrap subpage-hero-card">
            <h1>{data.title}</h1>
            <p>{data.lead}</p>
            <WaitlistTriggerButton label="Join the waitlist" className="promo-cta" />
          </div>
        </section>

        <div className="wrap subpage-content-shell">
          <div className="subpage-content">
            {data.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                {s.items && (
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>
                        <Check size={15} style={{ verticalAlign: "middle", color: "#0FD197", marginRight: 8 }} />
                        {i}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <a className="text-link" href="/#services">
              Back to Carify <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </main>

      <footer className="cars-footer">
        <div className="wrap footer-bar">
          <a className="cars-logo" href="/">
            <span className="cars-logo-frame">
              <img src="/carify-logo.jpg?v=2" alt="Carify logo" className="cars-logo-img" />
            </span>
            <span className="cars-logo-text">
              Carify<span>.ng</span>
            </span>
          </a>
          <div className="footer-nav">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
          <span className="footer-copy">© 2026 Carify</span>
        </div>
      </footer>
    </>
  );
}
