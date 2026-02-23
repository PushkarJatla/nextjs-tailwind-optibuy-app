"use client";

import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

const milestones = [
  { year: "2023", title: "The Idea", desc: "Born from frustration of switching tabs to compare prices across Amazon, Flipkart & Myntra." },
  { year: "2024", title: "Beta Launch", desc: "CompareWise went live with 500+ early users and a curated product database." },
  { year: "2025", title: "10K+ Users", desc: "Community grew massively. Added likes, ratings, and category filtering features." },
  { year: "2026", title: "Going Big", desc: "AI-powered recommendations, budget filters, and real-time price tracking launched." },
];



const values = [
  { icon: "🎯", title: "User First", desc: "Every decision starts and ends with what's best for our users." },
  { icon: "🔍", title: "Transparency", desc: "We show real prices, real ratings, and real reviews. No hidden agendas." },
  { icon: "⚡", title: "Speed", desc: "We respect your time. Fast results, instant comparisons, zero clutter." },
  { icon: "❤️", title: "Community", desc: "Powered by collective wisdom. Likes and reviews from real shoppers like you." },
  { icon: "🌱", title: "Growth", desc: "We're constantly improving based on your feedback and market trends." },
  { icon: "🔒", title: "Trust", desc: "Your data is safe. We never sell or misuse your personal information." },
];

export default function AboutPage() {
  const [counters, setCounters] = useState({ users: 0, products: 0, categories: 0, savings: 0 });
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    // Animate counters
    const targets = { users: 10000, products: 50000, categories: 15, savings: 2000000 };
    const duration = 1800;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters({
        users: Math.floor(targets.users * progress),
        products: Math.floor(targets.products * progress),
        categories: Math.floor(targets.categories * progress),
        savings: Math.floor(targets.savings * progress),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    values.forEach((_, i) => {
      setTimeout(() => setVisible(prev => [...prev, i]), 150 + i * 100);
    });
  }, []);

  return (
    <>
      <Navbar />
      <div className="about-root">

        {/* ── HERO ── */}
        <section className="about-hero">
          <div className="about-blob ab1" />
          <div className="about-blob ab2" />
          <div className="about-hero__inner">
            <span className="about-badge">🏢 Our Story</span>
            <h1 className="about-hero__title">We're on a Mission to Make <span className="about-accent">Shopping Smarter</span></h1>
            <p className="about-hero__sub">
              CompareWise was built by shoppers, for shoppers. We believe everyone deserves to make confident, informed purchase decisions without the hassle of visiting dozens of websites.
            </p>
          </div>
        </section>

        {/* ── STATS ── */}
        <section className="about-stats">
          {[
            { label: "Happy Users", value: `${(counters.users / 1000).toFixed(1)}K+` },
            { label: "Products Listed", value: `${(counters.products / 1000).toFixed(0)}K+` },
            { label: "Categories", value: `${counters.categories}+` },
            { label: "Rupees Saved", value: `₹${(counters.savings / 100000).toFixed(1)}L+` },
          ].map((s) => (
            <div key={s.label} className="about-stat">
              <p className="about-stat__value">{s.value}</p>
              <p className="about-stat__label">{s.label}</p>
            </div>
          ))}
        </section>

        {/* ── STORY ── */}
        <section className="about-story">
          <div className="about-story__text">
            <span className="about-badge about-badge--dark">📖 The Story</span>
            <h2 className="about-section-title" style={{ textAlign: "left" }}>Why We Built CompareWise</h2>
            <p className="about-para">
              It all started when one of our co-founders spent <strong>3 hours</strong> comparing the price of a laptop across Flipkart, Amazon, and Croma — only to realize he missed a better deal on another platform entirely.
            </p>
            <p className="about-para">
              That frustration sparked an idea: <em>What if you could see all options in one place, vote on the best, and buy with confidence?</em>
            </p>
            <p className="about-para">
              Today, CompareWise does exactly that — and we're just getting started. We're a community-powered price comparison platform for modern Indian shoppers.
            </p>
          </div>
          <div className="about-story__visual">
            <div className="about-story__card">
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🛒</div>
              <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "#064e3b" }}>Compare Everything</p>
              <p style={{ color: "#6b7280", fontSize: "0.9rem", marginTop: "6px" }}>Electronics, Fashion, Groceries, and 12+ more categories.</p>
            </div>
            <div className="about-story__card about-story__card--shifted">
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>❤️</div>
              <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "#064e3b" }}>Powered by People</p>
              <p style={{ color: "#6b7280", fontSize: "0.9rem", marginTop: "6px" }}>Community likes help surface the best products organically.</p>
            </div>
          </div>
        </section>

        {/* ── VALUES ── */}
        <section className="about-values">
          <span className="about-badge">💡 What We Stand For</span>
          <h2 className="about-section-title">Our Core Values</h2>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <div key={i} className={`about-value-card ${visible.includes(i) ? "about-value-card--in" : ""}`}>
                <div className="about-value-card__icon">{v.icon}</div>
                <h3 className="about-value-card__title">{v.title}</h3>
                <p className="about-value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section className="about-timeline">
          <span className="about-badge">🗓️ Journey</span>
          <h2 className="about-section-title">Our Milestones</h2>
          <div className="about-timeline__track">
            {milestones.map((m, i) => (
              <div key={i} className={`about-tl-item ${i % 2 === 0 ? "about-tl-item--left" : "about-tl-item--right"}`}>
                <div className="about-tl-item__card">
                  <span className="about-tl-item__year">{m.year}</span>
                  <h3 className="about-tl-item__title">{m.title}</h3>
                  <p className="about-tl-item__desc">{m.desc}</p>
                </div>
                <div className="about-tl-item__dot" />
              </div>
            ))}
            <div className="about-tl-line" />
          </div>
        </section>



        {/* ── CTA ── */}
        <section className="about-cta">
          <div className="about-blob ab3" />
          <h2 className="about-cta__title">Ready to Shop Smarter?</h2>
          <p className="about-cta__sub">Join thousands of users saving time and money with CompareWise every day.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/register" className="about-btn about-btn--white">Create Free Account</a>
            <a href="/" className="about-btn about-btn--outline">Browse Products →</a>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="about-footer">
          © 2025 CompareWise. All rights reserved. Buy Smart. Save Big.
        </footer>

      </div>

      <style>{`
        .about-root {
          font-family: 'Roboto', sans-serif;
          color: #1a1a2e;
          overflow-x: hidden;
          background: #f0fdf4;
        }
        .about-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
          pointer-events: none;
        }
        .ab1 { width: 400px; height: 400px; background: #6ee7b7; top: -100px; left: -80px; }
        .ab2 { width: 300px; height: 300px; background: #34d399; top: 100px; right: -60px; }
        .ab3 { width: 600px; height: 600px; background: #065f46; top: -100px; left: 50%; transform: translateX(-50%); opacity: 0.5; }

        /* BADGE */
        .about-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(16,185,129,0.12);
          border: 1px solid rgba(16,185,129,0.3);
          color: #065f46;
          padding: 5px 14px;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 600;
          margin-bottom: 16px;
        }
        .about-badge--dark {
          background: #ecfdf5;
          border-color: #6ee7b7;
        }

        /* HERO */
        .about-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #f0fdf4 100%);
          padding: 110px 8% 80px;
          text-align: center;
        }
        .about-hero__inner { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; }
        .about-hero__title {
          font-size: clamp(2rem, 4.5vw, 3.6rem);
          font-weight: 800;
          color: #064e3b;
          line-height: 1.2;
          margin-bottom: 20px;
          letter-spacing: -1px;
        }
        .about-accent {
          background: linear-gradient(135deg, #059669, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .about-hero__sub {
          font-size: 1.1rem;
          color: #374151;
          line-height: 1.8;
          max-width: 600px;
          margin: 0 auto;
        }

        /* STATS */
        .about-stats {
          display: flex;
          flex-wrap: wrap;
          background: linear-gradient(135deg, #059669, #10b981);
          padding: 40px 8%;
          gap: 0;
        }
        .about-stat {
          flex: 1; min-width: 140px; text-align: center;
          padding: 16px 24px;
          border-right: 1px solid rgba(255,255,255,0.2);
        }
        .about-stat:last-child { border-right: none; }
        .about-stat__value { font-size: 2.2rem; font-weight: 800; color: white; }
        .about-stat__label { font-size: 0.82rem; color: #a7f3d0; margin-top: 4px; font-weight: 500; }

        /* STORY */
        .about-story {
          display: flex;
          align-items: center;
          gap: 60px;
          padding: 80px 8%;
          background: white;
          flex-wrap: wrap;
        }
        .about-story__text { flex: 1; min-width: 280px; }
        .about-story__visual { flex: 0 0 300px; display: flex; flex-direction: column; gap: 20px; }
        .about-story__card {
          background: #f0fdf4;
          border: 1px solid #d1fae5;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 4px 20px rgba(5,150,105,0.08);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .about-story__card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(5,150,105,0.15); }
        .about-story__card--shifted { margin-left: 30px; }
        .about-section-title {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #064e3b;
          margin-bottom: 20px;
          text-align: center;
          letter-spacing: -0.5px;
        }
        .about-para { color: #374151; line-height: 1.8; margin-bottom: 16px; font-size: 1rem; }

        /* VALUES */
        .about-values {
          padding: 80px 8%;
          background: #f0fdf4;
          text-align: center;
        }
        .about-values__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
          margin-top: 8px;
        }
        .about-value-card {
          background: white;
          border-radius: 20px;
          padding: 32px 24px;
          border: 1px solid #d1fae5;
          box-shadow: 0 4px 20px rgba(5,150,105,0.06);
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s;
          text-align: left;
        }
        .about-value-card--in { opacity: 1; transform: translateY(0); }
        .about-value-card:hover { box-shadow: 0 12px 36px rgba(5,150,105,0.14); transform: translateY(-4px); }
        .about-value-card__icon { font-size: 2.2rem; margin-bottom: 14px; }
        .about-value-card__title { font-size: 1.05rem; font-weight: 700; color: #064e3b; margin-bottom: 8px; }
        .about-value-card__desc { font-size: 0.88rem; color: #6b7280; line-height: 1.6; }

        /* TIMELINE */
        .about-timeline {
          padding: 80px 8%;
          background: white;
          text-align: center;
          overflow: hidden;
        }
        .about-timeline__track {
          position: relative;
          max-width: 700px;
          margin: 0 auto;
          padding: 20px 0;
        }
        .about-tl-line {
          position: absolute;
          left: 50%;
          top: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, #059669, #34d399);
          transform: translateX(-50%);
          z-index: 0;
        }
        .about-tl-item {
          display: flex;
          align-items: center;
          margin-bottom: 40px;
          position: relative;
          z-index: 1;
        }
        .about-tl-item--left { flex-direction: row; }
        .about-tl-item--right { flex-direction: row-reverse; }
        .about-tl-item__card {
          background: white;
          border: 1px solid #d1fae5;
          border-radius: 16px;
          padding: 20px 24px;
          width: calc(50% - 32px);
          box-shadow: 0 4px 20px rgba(5,150,105,0.08);
          transition: box-shadow 0.3s, transform 0.3s;
          text-align: left;
        }
        .about-tl-item__card:hover { box-shadow: 0 10px 32px rgba(5,150,105,0.15); transform: translateY(-3px); }
        .about-tl-item__dot {
          width: 18px; height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #059669, #34d399);
          flex-shrink: 0;
          margin: 0 14px;
          box-shadow: 0 0 0 4px #d1fae5;
        }
        .about-tl-item__year {
          display: inline-block;
          background: linear-gradient(135deg, #059669, #10b981);
          color: white;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 999px;
          margin-bottom: 8px;
        }
        .about-tl-item__title { font-size: 1rem; font-weight: 700; color: #064e3b; margin-bottom: 4px; }
        .about-tl-item__desc { font-size: 0.85rem; color: #6b7280; line-height: 1.5; }

        /* TEAM */
        .about-team {
          padding: 80px 8%;
          background: #f0fdf4;
          text-align: center;
        }
        .about-team__grid {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          justify-content: center;
          margin-top: 8px;
        }
        .about-team-card {
          background: var(--card-bg, #d1fae5);
          border-radius: 24px;
          padding: 36px 28px;
          width: 200px;
          transition: transform 0.3s, box-shadow 0.3s;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          cursor: default;
        }
        .about-team-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.1); }
        .about-team-card__avatar { font-size: 3rem; margin-bottom: 14px; }
        .about-team-card__name { font-size: 0.95rem; font-weight: 700; color: #064e3b; margin-bottom: 4px; }
        .about-team-card__role { font-size: 0.8rem; color: #6b7280; }

        /* CTA */
        .about-cta {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%);
          padding: 80px 8%;
          text-align: center;
        }
        .about-cta__title { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 800; color: white; margin-bottom: 12px; position: relative; z-index: 1; }
        .about-cta__sub { font-size: 1rem; color: #a7f3d0; margin-bottom: 36px; position: relative; z-index: 1; }
        .about-btn {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 14px 32px; border-radius: 999px; font-weight: 700;
          font-size: 1rem; text-decoration: none; transition: all 0.25s;
          position: relative; z-index: 1;
        }
        .about-btn--white { background: white; color: #059669; box-shadow: 0 4px 20px rgba(0,0,0,0.15); }
        .about-btn--white:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .about-btn--outline { background: rgba(255,255,255,0.15); color: white; border: 2px solid rgba(255,255,255,0.5); }
        .about-btn--outline:hover { background: rgba(255,255,255,0.25); transform: translateY(-3px); }

        /* FOOTER */
        .about-footer {
          background: #064e3b;
          text-align: center;
          padding: 24px;
          color: #6ee7b7;
          font-size: 0.85rem;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .about-hero { padding: 100px 6% 60px; }
          .about-story { flex-direction: column; padding: 60px 6%; gap: 32px; }
          .about-story__visual { flex: none; width: 100%; }
          .about-story__card--shifted { margin-left: 0; }
          .about-tl-item--right { flex-direction: row; }
          .about-tl-item__card { width: calc(50% - 32px); }
          .about-tl-line { left: calc(50%); }
        }
      `}</style>
    </>
  );
}
