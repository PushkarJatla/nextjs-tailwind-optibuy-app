"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";


const features = [
    {
        icon: "🛒",
        title: "Add Your Products",
        desc: "Easily add products with name, price, image, category, and the site where it's listed.",
    },
    {
        icon: "⚖️",
        title: "Compare Prices",
        desc: "Side-by-side comparison of products across multiple platforms to find the best deal.",
    },
    {
        icon: "❤️",
        title: "Like & Rank",
        desc: "Community-powered likes help you identify the most popular and trusted products.",
    },
    {
        icon: "🏆",
        title: "Buy the Best",
        desc: "Confidently purchase the product with the most likes and the best price.",
    },
    {
        icon: "🗂️",
        title: "Browse by Category",
        desc: "Filter products by category — Electronics, Clothing, Books, and many more.",
    },
    {
        icon: "💰",
        title: "Budget Filters",
        desc: "Set your min and max budget to only see products within your price range.",
    },
];

const stats = [
    { label: "Products Listed", value: "10K+" },
    { label: "Happy Users", value: "5K+" },
    { label: "Categories", value: "15+" },
    { label: "Savings Made", value: "₹2M+" },
];

export default function LandingPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);
    const [visibleFeatures, setVisibleFeatures] = useState([]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);


    useEffect(() => {
        // If authenticated, go to products dashboard
        if (status === 'authenticated') {
            router.replace('/products');
        }
    }, [status, router]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Animate features in on mount
    useEffect(() => {
        features.forEach((_, i) => {
            setTimeout(() => {
                setVisibleFeatures((prev) => [...prev, i]);
            }, 200 + i * 120);
        });
    }, []);

    // Disable scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMenuOpen]);

    return (
        <div className="landing-root">
            {/* ── NAVBAR ── */}
            <nav
                className={`landing-nav ${scrolled ? "landing-nav--scrolled" : ""} ${isMenuOpen ? "landing-nav--open" : ""}`}
            >
                <div className="landing-nav__brand">
                    <img src="/shopping-bag.png" alt="Logo" className="landing-nav__logo" />
                    <span className="landing-nav__name">CompareWise</span>
                </div>

                {/* Desktop Links */}
                <div className="landing-nav__links hidden lg:flex items-center gap-8">
                    <Link href="/about" className="landing-nav__link">About</Link>
                    <Link href="/services" className="landing-nav__link">Services</Link>
                    <Link href="/contact" className="landing-nav__link">Contact</Link>
                </div>

                <div className="landing-nav__right">
                    <div className="landing-nav__actions hidden lg:flex">
                        <Link href="/login" className="landing-btn landing-btn--ghost">
                            Login
                        </Link>
                        <Link href="/register" className="landing-btn landing-btn--primary">
                            Sign Up Free
                        </Link>
                    </div>

                    <button
                        className="landing-nav__mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`landing-mobile-menu ${isMenuOpen ? "landing-mobile-menu--open" : ""}`}>
                    <div className="landing-mobile-menu__links">
                        <Link href="/about" className="landing-mobile-menu__link" onClick={() => setIsMenuOpen(false)}>About</Link>
                        <Link href="/services" className="landing-mobile-menu__link" onClick={() => setIsMenuOpen(false)}>Services</Link>
                        <Link href="/contact" className="landing-mobile-menu__link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                        <hr className="landing-mobile-menu__divider" />
                        <Link href="/login" className="landing-mobile-menu__link" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        <Link href="/register" className="landing-btn landing-btn--primary w-full" onClick={() => setIsMenuOpen(false)}>
                            Sign Up Free
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ── HERO ── */}
            <section className="landing-hero">
                <div className="blob blob--1" />
                <div className="blob blob--2" />
                <div className="blob blob--3" />

                <div className="landing-hero__content">
                    <span className="landing-badge">🚀 Smart Shopping, Reimagined</span>

                    <h1 className="landing-hero__title">
                        Compare Products.
                        <br />
                        <span className="landing-hero__title--accent">Buy Smarter.</span>
                    </h1>

                    <p className="landing-hero__sub">
                        Add products, compare prices across platforms, vote for the best,
                        and shop with total confidence — all in one place.
                    </p>

                    <div className="landing-hero__cta">
                        <Link href="/register" className="landing-btn landing-btn--hero-primary">
                            🚀 Get Started
                        </Link>
                        <Link href="/products" className="landing-btn landing-btn--hero-ghost">
                            Explore Now
                        </Link>
                    </div>

                </div>

                <div className="landing-hero__visual">
                    <div className="hero-card hero-card--top">
                        <span className="hero-card__emoji">👟</span>
                        <div>
                            <p className="hero-card__name">Nike Air Max 270</p>
                            <p className="hero-card__price">₹8,499</p>
                        </div>
                        <span className="hero-card__likes">❤️ 142</span>
                    </div>
                    <div className="hero-card hero-card--mid">
                        <span className="hero-card__emoji">📱</span>
                        <div>
                            <p className="hero-card__name">Samsung Galaxy S24</p>
                            <p className="hero-card__price">₹74,999</p>
                        </div>
                        <span className="hero-card__likes">❤️ 389</span>
                    </div>
                    <div className="hero-card hero-card--bot">
                        <span className="hero-card__emoji">💻</span>
                        <div>
                            <p className="hero-card__name">MacBook Air M2</p>
                            <p className="hero-card__price">₹1,14,900</p>
                        </div>
                        <span className="hero-card__likes">❤️ 512</span>
                    </div>
                    <div className="hero-badge-best">🏆 Best Pick</div>
                </div>
            </section>

            {/* ── STATS ── */}
            <section className="landing-stats">
                {stats.map((s) => (
                    <div key={s.label} className="landing-stat">
                        <p className="landing-stat__value">{s.value}</p>
                        <p className="landing-stat__label">{s.label}</p>
                    </div>
                ))}
            </section>

            {/* ── FEATURES ── */}
            <section className="landing-features">
                <h2 className="landing-section-title">Everything You Need to Shop Smart</h2>
                <div className="landing-features__grid">
                    {features.map((f, i) => (
                        <div
                            key={i}
                            className={`landing-feature-card ${visibleFeatures.includes(i) ? "landing-feature-card--visible" : ""}`}
                        >
                            <div className="landing-feature-card__icon">{f.icon}</div>
                            <h3 className="landing-feature-card__title">{f.title}</h3>
                            <p className="landing-feature-card__desc">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section className="landing-how">
                <h2 className="landing-section-title">How It Works</h2>
                <div className="landing-steps">
                    {[
                        { step: "01", title: "Explore Products", desc: "Browse a wide range of products across categories." },
                        { step: "02", title: "Add Your Own", desc: "Easily add new products you find online." },
                        { step: "03", title: "Compare & Vote", desc: "Find the best deals and like your favorites." },
                        { step: "04", title: "Shop Confidently", desc: "Purchase knowing you got the best value." },
                    ].map((s) => (
                        <div key={s.step} className="landing-step">
                            <div className="landing-step__num">{s.step}</div>
                            <h3 className="landing-step__title">{s.title}</h3>
                            <p className="landing-step__desc">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA BANNER ── */}
            <section className="landing-cta-banner">
                <div className="blob blob--cta1" />
                <div className="blob blob--cta2" />
                <h2 className="landing-cta-banner__title">
                    Ready to Start Comparing?
                </h2>
                <p className="landing-cta-banner__sub">
                    Join thousands of smart shoppers who save money every day with CompareWise.
                </p>
                <div className="landing-hero__cta" style={{ justifyContent: 'center' }}>
                    <Link href="/register" className="landing-btn landing-btn--hero-primary">
                        🚀 Start Comparing
                    </Link>
                    <Link href="/register" className="landing-btn landing-btn--hero-ghost landing-btn--light">
                        Create Free Account
                    </Link>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="landing-footer">
                <div className="landing-nav__brand">
                    <img src="/shopping-bag.png" alt="Logo" className="landing-nav__logo" />
                    <span className="landing-nav__name" style={{ color: "#6ee7b7" }}>CompareWise</span>
                </div>
                <p className="landing-footer__copy">© 2025 CompareWise. All rights reserved. Buy Smart. Save Big.</p>
            </footer>

            <style>{`
        .landing-root { font-family: 'Roboto', sans-serif; color: #1a1a2e; overflow-x: hidden; background: #f0fdf4; }
        .blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.35; pointer-events: none; z-index: 0; }
        .blob--1 { width: 420px; height: 420px; background: #6ee7b7; top: -80px; left: -100px; }
        .blob--2 { width: 320px; height: 320px; background: #34d399; top: 200px; right: -60px; }
        .blob--3 { width: 260px; height: 260px; background: #a7f3d0; bottom: -60px; left: 40%; }
        .blob--cta1 { width: 500px; height: 500px; background: #059669; top: -120px; left: -80px; }
        .blob--cta2 { width: 400px; height: 400px; background: #10b981; bottom: -100px; right: -60px; }

        .landing-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 16px 32px; transition: all 0.3s ease; background: transparent; }
        .landing-nav--scrolled { background: rgba(255,255,255,0.92); backdrop-filter: blur(12px); box-shadow: 0 2px 24px rgba(16,185,129,0.12); }
        .landing-nav--open { background: white !important; }
        .landing-nav__brand { display: flex; align-items: center; gap: 10px; z-index: 102; }
        .landing-nav__logo { width: 38px; height: 38px; object-fit: contain; }
        .landing-nav__name { font-size: 1.4rem; font-weight: 700; color: #065f46; letter-spacing: -0.5px; }
        .landing-nav__links { margin: 0 40px; }
        .landing-nav__link { font-size: 0.95rem; font-weight: 600; color: #065f46; text-decoration: none; transition: color 0.25s ease; position: relative; }
        .landing-nav__link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: #10b981; transition: width 0.3s ease; }
        .landing-nav__link:hover { color: #10b981; }
        .landing-nav__link:hover::after { width: 100%; }
        .landing-nav__right { display: flex; align-items: center; gap: 16px; z-index: 102; }
        .landing-nav__actions { display: none; gap: 12px; align-items: center; }
        @media (min-width: 1024px) { .landing-nav__actions { display: flex; } }
        .landing-nav__mobile-toggle { font-size: 1.8rem; color: #065f46; background: none; border: none; cursor: pointer; display: none; align-items: center; justify-content: center; z-index: 101; }
        @media (max-width: 1024px) { .landing-nav__mobile-toggle { display: flex; } }

        .landing-mobile-menu { position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: white; z-index: 100; transform: translateY(-100%); transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1); display: flex; flex-direction: column; padding: 100px 32px 40px; }
        .landing-mobile-menu--open { transform: translateY(0); }
        .landing-mobile-menu__links { display: flex; flex-direction: column; gap: 24px; }
        .landing-mobile-menu__link { font-size: 1.5rem; font-weight: 700; color: #064e3b; text-decoration: none; border-bottom: 1px solid #f0fdf4; padding-bottom: 12px; }
        .landing-mobile-menu__divider { border: none; border-top: 1px solid #d1fae5; margin: 8px 0; }

        .landing-btn { display: inline-flex; align-items: center; justify-content: center; padding: 10px 22px; border-radius: 999px; font-weight: 600; font-size: 0.9rem; text-decoration: none; transition: all 0.25s ease; cursor: pointer; border: none; outline: none; }
        .landing-btn--ghost { background: transparent; border: 1.5px solid #059669; color: #059669; }
        .landing-btn--ghost:hover { background: #ecfdf5; transform: translateY(-1px); }
        .landing-btn--primary { background: linear-gradient(135deg, #059669 0%, #10b981 100%); color: white; box-shadow: 0 4px 14px rgba(5,150,105,0.35); }
        .landing-btn--primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(5,150,105,0.45); }
        .landing-btn--hero-primary { padding: 14px 32px; font-size: 1.05rem; background: linear-gradient(135deg, #059669 0%, #34d399 100%); color: white; box-shadow: 0 6px 22px rgba(5,150,105,0.4); border-radius: 999px; text-decoration: none; font-weight: 700; transition: all 0.25s ease; display: inline-flex; align-items: center; gap: 6px; }
        .landing-btn--hero-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(5,150,105,0.5); }
        .landing-btn--hero-ghost { padding: 14px 32px; font-size: 1.05rem; background: white; color: #059669; border: 2px solid #059669; border-radius: 999px; text-decoration: none; font-weight: 700; transition: all 0.25s ease; display: inline-flex; align-items: center; }
        .landing-btn--hero-ghost:hover { background: #ecfdf5; transform: translateY(-3px); box-shadow: 0 8px 20px rgba(5,150,105,0.2); }
        .landing-btn--light { background: rgba(255,255,255,0.15) !important; color: white !important; border: 2px solid rgba(255,255,255,0.6) !important; }
        .landing-btn--light:hover { background: rgba(255,255,255,0.25) !important; }

        .landing-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: space-between; padding: 140px 10% 100px; gap: 60px; overflow: hidden; background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 40%, #f0fdf4 100%); }
        .landing-hero__content { flex: 1; max-width: 580px; position: relative; z-index: 1; }
        .landing-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.3); color: #065f46; padding: 6px 16px; border-radius: 999px; font-size: 0.85rem; font-weight: 600; margin-bottom: 20px; }
        .landing-hero__title { font-size: clamp(2.4rem, 5vw, 4rem); font-weight: 800; line-height: 1.15; color: #064e3b; margin-bottom: 18px; letter-spacing: -1px; }
        .landing-hero__title--accent { background: linear-gradient(135deg, #059669, #34d399); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .landing-hero__sub { font-size: 1.15rem; color: #374151; line-height: 1.7; margin-bottom: 32px; max-width: 480px; }
        .landing-hero__cta { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
        .landing-hero__trust { font-size: 0.82rem; color: #6b7280; margin-top: 4px; }

        .landing-hero__visual { flex: 0 0 480px; position: relative; height: 450px; z-index: 1; display: flex; align-items: center; justify-content: center; }
        .hero-card { 
            position: absolute; 
            display: flex; 
            align-items: center; 
            gap: 16px; 
            background: rgba(255, 255, 255, 0.8); 
            backdrop-filter: blur(10px);
            border-radius: 24px; 
            padding: 16px 24px; 
            box-shadow: 0 20px 40px rgba(5,150,105,0.12), inset 0 0 0 1px rgba(255,255,255,0.5); 
            border: 1px solid rgba(209, 250, 229, 0.5); 
            min-width: 280px; 
            animation: floatCard 6s ease-in-out infinite;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .hero-card:hover { transform: scale(1.05) rotate(2deg); z-index: 50; background: white; }
        .hero-card--top { top: 5%; right: -50px; animation-delay: 0s; transform: rotate(-3deg); }
        .hero-card--mid { top: 48%; left: -90px; animation-delay: 1.5s; transform: rotate(2deg); }
        .hero-card--bot { bottom: 5%; right: -20px; animation-delay: 3s; transform: rotate(-1deg); }
        
        @keyframes floatCard { 0%, 100% { transform: translateY(0) rotate(var(--rot, 0deg)); } 50% { transform: translateY(-15px) rotate(var(--rot, 0deg)); } }
        .hero-card--top { --rot: -3deg; }
        .hero-card--mid { --rot: 2deg; }
        .hero-card--bot { --rot: -1deg; }

        .hero-card__emoji { font-size: 2.2rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1)); }
        .hero-card__name { font-size: 0.95rem; font-weight: 700; color: #064e3b; margin-bottom: 2px; }
        .hero-card__price { font-size: 1.1rem; font-weight: 800; color: #059669; }
        .hero-card__likes {
          margin-left: auto;
          font-size: 0.85rem;
          background: #fef2f2;
          color: #dc2626;
          padding: 6px 12px;
          border-radius: 999px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .hero-badge-best { 
            position: absolute; 
            top: 30%; 
            left: 20%; 
            background: linear-gradient(135deg, #f59e0b, #fbbf24); 
            color: white; 
            font-weight: 800; 
            font-size: 0.9rem; 
            padding: 8px 18px; 
            border-radius: 999px; 
            box-shadow: 0 10px 25px rgba(245,158,11,0.4); 
            animation: pulse 2.5s ease-in-out infinite; 
            z-index: 5;
        }
        @keyframes pulse { 0%, 100% { transform: scale(1) rotate(-5deg); } 50% { transform: scale(1.1) rotate(-8deg); } }

        .landing-stats { display: flex; justify-content: center; flex-wrap: wrap; gap: 0; background: linear-gradient(135deg, #059669 0%, #10b981 100%); padding: 40px 8%; }
        .landing-stat { flex: 1; min-width: 140px; text-align: center; padding: 16px 24px; border-right: 1px solid rgba(255,255,255,0.2); }
        .landing-stat:last-child { border-right: none; }
        .landing-stat__value { font-size: 2.2rem; font-weight: 800; color: white; line-height: 1; }
        .landing-stat__label { font-size: 0.85rem; color: #a7f3d0; margin-top: 4px; font-weight: 500; }

        .landing-section-title { text-align: center; font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 800; color: #064e3b; margin-bottom: 48px; }
        .landing-features { padding: 80px 8%; background: #f0fdf4; }
        .landing-features__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .landing-feature-card { background: white; border-radius: 20px; padding: 32px 28px; border: 1px solid #d1fae5; box-shadow: 0 4px 20px rgba(5,150,105,0.07); opacity: 0; transform: translateY(24px); transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease; }
        .landing-feature-card--visible { opacity: 1; transform: translateY(0); }
        .landing-feature-card:hover { box-shadow: 0 12px 40px rgba(5,150,105,0.15); transform: translateY(-4px); border-color: #6ee7b7; }
        .landing-feature-card__icon { font-size: 2.4rem; margin-bottom: 16px; }
        .landing-feature-card__title { font-size: 1.1rem; font-weight: 700; color: #064e3b; margin-bottom: 8px; }
        .landing-feature-card__desc { font-size: 0.9rem; color: #6b7280; line-height: 1.6; }

        .landing-how { padding: 80px 8%; background: white; }
        .landing-steps { display: flex; justify-content: center; flex-wrap: wrap; gap: 32px; }
        .landing-step { flex: 1; min-width: 180px; max-width: 220px; text-align: center; }
        .landing-step__num { width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #059669, #34d399); color: white; font-size: 1.2rem; font-weight: 800; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; box-shadow: 0 4px 16px rgba(5,150,105,0.35); }
        .landing-step__title { font-size: 1rem; font-weight: 700; color: #064e3b; margin-bottom: 6px; }
        .landing-step__desc { font-size: 0.85rem; color: #6b7280; line-height: 1.5; }

        .landing-cta-banner { position: relative; overflow: hidden; padding: 80px 8%; background: linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%); text-align: center; }
        .landing-cta-banner__title { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 800; color: white; margin-bottom: 12px; position: relative; z-index: 1; }
        .landing-cta-banner__sub { font-size: 1rem; color: #a7f3d0; margin-bottom: 36px; position: relative; z-index: 1; max-width: 480px; margin-left: auto; margin-right: auto; }

        .landing-footer { background: #064e3b; padding: 32px 8%; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
        .landing-footer__copy { font-size: 0.8rem; color: #6ee7b7; text-align: center; flex: 1; min-width: 200px; }
        .landing-footer__links { display: flex; gap: 20px; flex-wrap: wrap; }
        .landing-footer__link { color: #a7f3d0; text-decoration: none; font-size: 0.85rem; transition: color 0.2s; }
        .landing-footer__link:hover { color: white; }

        @media (max-width: 1024px) {
          .landing-nav__links { display: none; }
        }

        @media (max-width: 768px) {
          .landing-hero { flex-direction: column; padding: 120px 6% 60px; text-align: center; }
          .landing-hero__content { max-width: 100%; }
          .landing-hero__cta { justify-content: center; }
          .landing-hero__visual { flex: none; width: 100%; height: 380px; margin-top: 60px; perspective: 1000px; }
          
          .hero-card { min-width: 240px; padding: 12px 20px; }
          .hero-card--top { top: 0; right: 0; transform: rotate(-2deg) scale(0.9); }
          .hero-card--mid { top: 35%; left: 0; transform: rotate(2deg) scale(0.95); z-index: 10; }
          .hero-card--bot { bottom: 0; right: 5%; transform: rotate(-1deg) scale(0.9); }
          .hero-badge-best { top: 20%; left: 10%; }

          .landing-nav { padding: 14px 20px; }
          .landing-nav__name { font-size: 1.2rem; }
          .landing-stat { min-width: 120px; border-right: none; border-bottom: 1px solid rgba(255,255,255,0.1); }
          .landing-stat:last-child { border-bottom: none; }
          .landing-footer { flex-direction: column; text-align: center; }
        }

        @media (max-width: 480px) {
          .landing-hero__title { font-size: 2.4rem; }
          .landing-hero__visual { height: 320px; }
          .hero-card { min-width: 200px; padding: 10px 16px; }
          .hero-card--top { right: -10px; }
          .hero-card--mid { left: -10px; }
          .hero-card__emoji { font-size: 1.8rem; }
          .hero-card__price { font-size: 1rem; }
        }
      `}</style>
        </div>
    );
}