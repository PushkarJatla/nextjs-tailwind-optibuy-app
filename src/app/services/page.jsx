"use client";

import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import {
  FaSearch, FaStar, FaTags, FaChartBar,
  FaHeart, FaFilter, FaShieldAlt, FaBell
} from "react-icons/fa";

const services = [
  {
    icon: <FaSearch />,
    color: "#dbeafe",
    accent: "#3b82f6",
    title: "Product Discovery",
    desc: "Find top-rated products from Amazon, Flipkart, Myntra and more using our powerful unified search engine.",
    features: ["Cross-platform search", "Real-time results", "Keyword suggestions"],
  },
  {
    icon: <FaTags />,
    color: "#fef3c7",
    accent: "#f59e0b",
    title: "Price Comparison",
    desc: "Compare prices across different platforms side-by-side to get the absolute best deal — no more tab switching.",
    features: ["Live price tracking", "Price history graph", "Deal alerts"],
  },
  {
    icon: <FaStar />,
    color: "#d1fae5",
    accent: "#059669",
    title: "Ratings & Reviews",
    desc: "See real user reviews and aggregated ratings to make fully informed decisions before adding to cart.",
    features: ["Verified reviews", "Rating breakdown", "Pros & Cons summary"],
  },
  {
    icon: <FaChartBar />,
    color: "#ede9fe",
    accent: "#7c3aed",
    title: "Trends & Insights",
    desc: "Track trending products and analyze popularity across regions and categories in real time.",
    features: ["Trending lists", "Category insights", "Regional popularity"],
  },
  {
    icon: <FaHeart />,
    color: "#fee2e2",
    accent: "#ef4444",
    title: "Community Likes",
    desc: "Let the community guide your purchases. Products with the most likes surface to the top automatically.",
    features: ["Like system", "Most-liked filters", "Crowd wisdom"],
  },
  {
    icon: <FaFilter />,
    color: "#fce7f3",
    accent: "#ec4899",
    title: "Smart Filters",
    desc: "Filter by budget, category, rating and more. Set your min/max price range and find exactly what you need.",
    features: ["Budget filter", "Category filter", "Rating filter"],
  },
  {
    icon: <FaShieldAlt />,
    color: "#f0fdf4",
    accent: "#10b981",
    title: "Trusted Data",
    desc: "We source and verify product data rigorously so you always see accurate, up-to-date pricing.",
    features: ["Verified listings", "No fake products", "Regular updates"],
  },
  {
    icon: <FaBell />,
    color: "#fff7ed",
    accent: "#f97316",
    title: "Price Drop Alerts",
    desc: "Get notified the moment a product you're watching drops in price. Never miss a deal again.",
    features: ["Email alerts", "Price threshold", "Watchlist"],
  },
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    color: "#d1fae5",
    accent: "#059669",
    features: ["Browse all products", "Basic price comparison", "Community likes", "Category filters", "Up to 10 watchlist items"],
    cta: "Get Started",
    href: "/register",
    popular: false,
  },
  {
    name: "Pro",
    price: "₹199",
    period: "/ month",
    color: "#064e3b",
    accent: "#34d399",
    textColor: "white",
    features: ["Everything in Free", "Unlimited watchlist", "Price drop alerts", "Price history graphs", "Priority support", "Ad-free experience"],
    cta: "Upgrade to Pro",
    href: "/register",
    popular: true,
  },
  {
    name: "Team",
    price: "₹599",
    period: "/ month",
    color: "#ecfdf5",
    accent: "#059669",
    features: ["Everything in Pro", "Up to 10 members", "Shared wishlists", "Group comparison", "Dedicated account manager"],
    cta: "Contact Us",
    href: "/contact",
    popular: false,
  },
];

export default function ServicesPage() {
  const [activeCard, setActiveCard] = useState(null);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    services.forEach((_, i) => {
      setTimeout(() => setVisibleCards(prev => [...prev, i]), 100 + i * 80);
    });
  }, []);

  return (
    <>
      <Navbar />
      <div className="svc-root">

        {/* ── HERO ── */}
        <section className="svc-hero">
          <div className="svc-blob s1" />
          <div className="svc-blob s2" />
          <div className="svc-hero__inner">
            <span className="svc-badge">⚙️ What We Offer</span>
            <h1 className="svc-hero__title">
              Powerful Services to Help You <span className="svc-accent">Shop Smarter</span>
            </h1>
            <p className="svc-hero__sub">
              From price comparison to community insights — CompareWise gives you every tool you need to make the best purchase, every time.
            </p>
          </div>
        </section>

        {/* ── SERVICES GRID ── */}
        <section className="svc-grid-section">
          <span className="svc-badge" style={{ display: "block", textAlign: "center", marginBottom: "8px" }}>🛠️ Our Features</span>
          <h2 className="svc-section-title">Everything You Need, All in One Place</h2>
          <p className="svc-section-sub">A comprehensive suite of tools designed for the smart Indian shopper.</p>
          <div className="svc-grid">
            {services.map((s, i) => (
              <div
                key={i}
                className={`svc-card ${visibleCards.includes(i) ? "svc-card--in" : ""} ${activeCard === i ? "svc-card--active" : ""}`}
                style={{ "--card-bg": s.color, "--card-accent": s.accent }}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="svc-card__icon-wrap">
                  <span className="svc-card__icon">{s.icon}</span>
                </div>
                <h3 className="svc-card__title">{s.title}</h3>
                <p className="svc-card__desc">{s.desc}</p>
                <ul className="svc-card__feats">
                  {s.features.map((f, fi) => (
                    <li key={fi} className="svc-card__feat">
                      <span className="svc-card__feat-dot" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="svc-how">
          <span className="svc-badge" style={{ display: "block", textAlign: "center", marginBottom: "8px" }}>🔄 The Process</span>
          <h2 className="svc-section-title">How CompareWise Works</h2>
          <div className="svc-steps">
            {[
              { num: "1", icon: "📝", title: "Sign Up Free", desc: "Create your account in under 30 seconds. No credit card needed." },
              { num: "2", icon: "🔍", title: "Search or Add Products", desc: "Browse existing listings or add new products with details and images." },
              { num: "3", icon: "⚖️", title: "Compare Options", desc: "See prices, ratings, and specs side by side across platforms." },
              { num: "4", icon: "❤️", title: "Like the Best", desc: "Vote with the community and surface the most trusted products." },
              { num: "5", icon: "🛒", title: "Buy with Confidence", desc: "Click through to purchase the highest-rated, best-priced option." },
            ].map((step, i) => (
              <div key={i} className="svc-step">
                <div className="svc-step__num">{step.num}</div>
                <div className="svc-step__icon">{step.icon}</div>
                <h3 className="svc-step__title">{step.title}</h3>
                <p className="svc-step__desc">{step.desc}</p>
                {i < 4 && <div className="svc-step__arrow">→</div>}
              </div>
            ))}
          </div>
        </section>

        {/* ── PRICING ── */}
        <section className="svc-pricing">
          <span className="svc-badge" style={{ display: "block", textAlign: "center", marginBottom: "8px" }}>💰 Pricing</span>
          <h2 className="svc-section-title">Simple, Transparent Pricing</h2>
          <p className="svc-section-sub">Start free, upgrade when you're ready. No hidden charges.</p>
          <div className="svc-plans">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`svc-plan ${p.popular ? "svc-plan--popular" : ""}`}
                style={{ "--plan-bg": p.color, "--plan-accent": p.accent, color: p.textColor || "#064e3b" }}
              >
                {p.popular && <div className="svc-plan__badge">⭐ Most Popular</div>}
                <h3 className="svc-plan__name" style={{ color: p.textColor || "#064e3b" }}>{p.name}</h3>
                <div className="svc-plan__price" style={{ color: p.accent }}>
                  {p.price}
                  <span className="svc-plan__period" style={{ color: p.textColor ? "#a7f3d0" : "#6b7280" }}>{p.period}</span>
                </div>
                <ul className="svc-plan__feats">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="svc-plan__feat" style={{ color: p.textColor ? "#d1fae5" : "#374151" }}>
                      <span style={{ color: p.accent }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href={p.href} className="svc-plan__cta" style={{ background: p.accent, color: p.popular ? "#064e3b" : "white" }}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="svc-cta">
          <div className="svc-blob s3" />
          <h2 className="svc-cta__title">Start Comparing for Free Today</h2>
          <p className="svc-cta__sub">No credit card. No commitment. Just smarter shopping.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
            <a href="/register" className="svc-btn svc-btn--white">Create Free Account</a>
            <a href="/contact" className="svc-btn svc-btn--outline">Have Questions?</a>
          </div>
        </section>

        <footer className="svc-footer">
          © 2025 CompareWise. All rights reserved. Buy Smart. Save Big.
        </footer>
      </div>

      <style>{`
        .svc-root { font-family: 'Roboto', sans-serif; color: #1a1a2e; overflow-x: hidden; background: #f0fdf4; }

        .svc-blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.3; pointer-events: none; }
        .s1 { width: 420px; height: 420px; background: #6ee7b7; top: -80px; left: -100px; }
        .s2 { width: 300px; height: 300px; background: #34d399; top: 160px; right: -60px; }
        .s3 { width: 600px; height: 600px; background: #065f46; top: -120px; left: 50%; transform: translateX(-50%); opacity: 0.5; }

        .svc-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.3);
          color: #065f46; padding: 5px 14px; border-radius: 999px;
          font-size: 0.82rem; font-weight: 600; margin-bottom: 14px;
        }

        /* HERO */
        .svc-hero {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #f0fdf4 100%);
          padding: 110px 8% 80px; text-align: center;
        }
        .svc-hero__inner { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; }
        .svc-hero__title {
          font-size: clamp(2rem, 4.5vw, 3.6rem); font-weight: 800; color: #064e3b;
          line-height: 1.2; margin-bottom: 20px; letter-spacing: -1px;
        }
        .svc-accent {
          background: linear-gradient(135deg, #059669, #34d399);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .svc-hero__sub { font-size: 1.1rem; color: #374151; line-height: 1.8; max-width: 600px; margin: 0 auto; }

        /* SECTION */
        .svc-section-title {
          font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; color: #064e3b;
          margin-bottom: 10px; text-align: center; letter-spacing: -0.5px;
        }
        .svc-section-sub { text-align: center; color: #6b7280; font-size: 1rem; margin-bottom: 48px; max-width: 520px; margin-left: auto; margin-right: auto; }

        /* SERVICES GRID */
        .svc-grid-section { padding: 80px 8%; background: white; }
        .svc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 24px; }
        .svc-card {
          background: var(--card-bg, #f0fdf4);
          border-radius: 20px; padding: 28px 24px;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          opacity: 0; transform: translateY(24px);
          transition: opacity 0.5s, transform 0.5s, box-shadow 0.3s;
          cursor: default;
        }
        .svc-card--in { opacity: 1; transform: translateY(0); }
        .svc-card:hover { box-shadow: 0 14px 40px rgba(0,0,0,0.12); transform: translateY(-5px); }
        .svc-card__icon-wrap {
          width: 52px; height: 52px; border-radius: 14px;
          background: white; display: flex; align-items: center; justify-content: center;
          margin-bottom: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .svc-card__icon { font-size: 1.4rem; color: var(--card-accent); }
        .svc-card__title { font-size: 1.05rem; font-weight: 700; color: #064e3b; margin-bottom: 8px; }
        .svc-card__desc { font-size: 0.87rem; color: #6b7280; line-height: 1.6; margin-bottom: 16px; }
        .svc-card__feats { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
        .svc-card__feat { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: #374151; }
        .svc-card__feat-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--card-accent); flex-shrink: 0; }

        /* HOW IT WORKS */
        .svc-how { padding: 80px 8%; background: #f0fdf4; text-align: center; }
        .svc-steps {
          display: flex; flex-wrap: wrap; justify-content: center; gap: 0;
          position: relative; align-items: flex-start;
        }
        .svc-step { flex: 1; min-width: 150px; max-width: 200px; text-align: center; padding: 20px 12px; position: relative; }
        .svc-step__num {
          width: 40px; height: 40px; border-radius: 50%;
          background: linear-gradient(135deg, #059669, #34d399);
          color: white; font-size: 1rem; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 10px; box-shadow: 0 4px 14px rgba(5,150,105,0.35);
        }
        .svc-step__icon { font-size: 1.8rem; margin-bottom: 8px; }
        .svc-step__title { font-size: 0.92rem; font-weight: 700; color: #064e3b; margin-bottom: 4px; }
        .svc-step__desc { font-size: 0.8rem; color: #6b7280; line-height: 1.5; }
        .svc-step__arrow {
          position: absolute; right: -12px; top: 28px;
          font-size: 1.4rem; color: #10b981; font-weight: 800; z-index: 1;
        }

        /* PRICING */
        .svc-pricing { padding: 80px 8%; background: white; text-align: center; }
        .svc-plans { display: flex; flex-wrap: wrap; gap: 24px; justify-content: center; margin-top: 8px; }
        .svc-plan {
          background: var(--plan-bg, #ecfdf5);
          border-radius: 24px; padding: 36px 28px; width: 280px;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          transition: transform 0.3s, box-shadow 0.3s;
          position: relative; text-align: left;
        }
        .svc-plan:hover { transform: translateY(-6px); box-shadow: 0 18px 48px rgba(0,0,0,0.12); }
        .svc-plan--popular { transform: scale(1.04); box-shadow: 0 20px 60px rgba(5,150,105,0.3); }
        .svc-plan--popular:hover { transform: scale(1.04) translateY(-6px); }
        .svc-plan__badge {
          position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
          background: linear-gradient(135deg, #f59e0b, #fbbf24);
          color: white; font-size: 0.78rem; font-weight: 700;
          padding: 5px 16px; border-radius: 999px; white-space: nowrap;
          box-shadow: 0 4px 12px rgba(245,158,11,0.4);
        }
        .svc-plan__name { font-size: 1rem; font-weight: 700; margin-bottom: 8px; }
        .svc-plan__price { font-size: 2.4rem; font-weight: 800; line-height: 1; margin-bottom: 6px; }
        .svc-plan__period { font-size: 0.9rem; font-weight: 400; margin-left: 2px; }
        .svc-plan__feats { list-style: none; padding: 0; margin: 20px 0 24px; display: flex; flex-direction: column; gap: 10px; }
        .svc-plan__feat { font-size: 0.88rem; display: flex; align-items: flex-start; gap: 8px; }
        .svc-plan__cta {
          display: block; text-align: center; padding: 13px;
          border-radius: 999px; font-weight: 700; font-size: 0.95rem;
          text-decoration: none; transition: all 0.25s;
          box-shadow: 0 4px 14px rgba(0,0,0,0.15);
        }
        .svc-plan__cta:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }

        /* CTA */
        .svc-cta {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%);
          padding: 80px 8%; text-align: center;
        }
        .svc-cta__title { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 800; color: white; margin-bottom: 12px; position: relative; z-index: 1; }
        .svc-cta__sub { font-size: 1rem; color: #a7f3d0; margin-bottom: 36px; position: relative; z-index: 1; }
        .svc-btn {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 14px 32px; border-radius: 999px; font-weight: 700;
          font-size: 1rem; text-decoration: none; transition: all 0.25s; position: relative; z-index: 1;
        }
        .svc-btn--white { background: white; color: #059669; box-shadow: 0 4px 20px rgba(0,0,0,0.15); }
        .svc-btn--white:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .svc-btn--outline { background: rgba(255,255,255,0.15); color: white; border: 2px solid rgba(255,255,255,0.5); }
        .svc-btn--outline:hover { background: rgba(255,255,255,0.25); transform: translateY(-3px); }

        .svc-footer { background: #064e3b; text-align: center; padding: 24px; color: #6ee7b7; font-size: 0.85rem; }

        @media (max-width: 768px) {
          .svc-hero { padding: 100px 6% 60px; }
          .svc-step__arrow { display: none; }
          .svc-plan { width: 100%; max-width: 340px; }
          .svc-plan--popular { transform: scale(1); }
        }
      `}</style>
    </>
  );
}
