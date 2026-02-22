"use client";
import { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaCommentDots, FaClipboard, FaMapMarkerAlt, FaClock, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import emailjs from "@emailjs/browser";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

const contactInfo = [
  {
    icon: <FaEnvelope />,
    label: "Email Us",
    value: "support@comparewise.in",
    sub: "We reply within 24 hours",
    color: "#dbeafe",
    accent: "#3b82f6",
  },
  {
    icon: <FaPhone />,
    label: "Call Us",
    value: "+91 98765 43210",
    sub: "Mon – Fri, 9am – 6pm IST",
    color: "#d1fae5",
    accent: "#059669",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Our Office",
    value: "Pune, Maharashtra",
    sub: "India",
    color: "#fef3c7",
    accent: "#f59e0b",
  },
  {
    icon: <FaClock />,
    label: "Working Hours",
    value: "Mon – Sat: 9am – 7pm",
    sub: "Sunday: 10am – 4pm",
    color: "#ede9fe",
    accent: "#7c3aed",
  },
];

const faqs = [
  { q: "Is CompareWise free to use?", a: "Yes! The core features are completely free. We offer a Pro plan for advanced features like price alerts and unlimited watchlists." },
  { q: "How do I add a product?", a: "After logging in, click the '➕ Add Product' button on the home page. Fill in the name, price, site, image, and category." },
  { q: "Can I compare products from different platforms?", a: "Absolutely! Users can add the same product from different sites, and you can compare all versions side by side." },
  { q: "How does the likes system work?", a: "Logged-in users can like a product once. The product with the most likes gets promoted as the community's top pick." },
  { q: "Is my data safe?", a: "Yes. We use industry-standard encryption and never sell your personal data to third parties." },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", subject: "",
    message: "", type: "General Inquiry", contactMethod: "email",
  });
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs.send("service_6606ytx", "template_pj7iv4e", form, "H403Nm5NKck8UcAOc")
      .then(() => {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setForm({ name: "", email: "", phone: "", subject: "", message: "", type: "General Inquiry", contactMethod: "email" });
        setLoading(false);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        toast.error("Failed to send. Please try again.");
        setLoading(false);
      });
  };

  return (
    <>
      <Navbar />
      <div className="ct-root">

        {/* ── HERO ── */}
        <section className="ct-hero">
          <div className="ct-blob cb1" />
          <div className="ct-blob cb2" />
          <div className="ct-hero__inner">
            <span className="ct-badge">📬 Get in Touch</span>
            <h1 className="ct-hero__title">
              We'd Love to <span className="ct-accent">Hear From You</span>
            </h1>
            <p className="ct-hero__sub">
              Whether you have a question, feedback, or just want to say hello — our team is here and ready to help.
            </p>
            <div className="ct-hero__socials">
              <a href="#" className="ct-social" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="#" className="ct-social" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="ct-social" aria-label="Instagram"><FaInstagram /></a>
            </div>
          </div>
        </section>

        {/* ── CONTACT INFO CARDS ── */}
        <section className="ct-info-section">
          {contactInfo.map((c, i) => (
            <div key={i} className="ct-info-card" style={{ "--ci-bg": c.color, "--ci-accent": c.accent }}>
              <div className="ct-info-card__icon">{c.icon}</div>
              <div>
                <p className="ct-info-card__label">{c.label}</p>
                <p className="ct-info-card__value">{c.value}</p>
                <p className="ct-info-card__sub">{c.sub}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ── MAIN CONTENT: FORM + FAQ ── */}
        <section className="ct-main">

          {/* FORM */}
          <div className="ct-form-wrap">
            <div className="ct-form-header">
              <span className="ct-badge">✉️ Send Message</span>
              <h2 className="ct-form-title">Drop Us a Message</h2>
              <p className="ct-form-sub">Fill out the form and we'll respond within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="ct-form">
              {/* Row 1: Name + Email */}
              <div className="ct-form__row">
                <div className="ct-field">
                  <label className="ct-field__label">Full Name *</label>
                  <div className="ct-field__input-wrap">
                    <FaUser className="ct-field__icon" />
                    <input name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} required className="ct-field__input" />
                  </div>
                </div>
                <div className="ct-field">
                  <label className="ct-field__label">Email Address *</label>
                  <div className="ct-field__input-wrap">
                    <FaEnvelope className="ct-field__icon" />
                    <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required className="ct-field__input" />
                  </div>
                </div>
              </div>

              {/* Row 2: Phone + Subject */}
              <div className="ct-form__row">
                <div className="ct-field">
                  <label className="ct-field__label">Phone Number</label>
                  <div className="ct-field__input-wrap">
                    <FaPhone className="ct-field__icon" />
                    <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} className="ct-field__input" />
                  </div>
                </div>
                <div className="ct-field">
                  <label className="ct-field__label">Subject</label>
                  <div className="ct-field__input-wrap">
                    <FaClipboard className="ct-field__icon" />
                    <input name="subject" type="text" placeholder="Brief subject" value={form.subject} onChange={handleChange} className="ct-field__input" />
                  </div>
                </div>
              </div>

              {/* Message Type + Contact Preference */}
              <div className="ct-form__row">
                <div className="ct-field">
                  <label className="ct-field__label">Message Type</label>
                  <div className="ct-field__input-wrap">
                    <select name="type" value={form.type} onChange={handleChange} className="ct-field__input ct-field__select">
                      <option>General Inquiry</option>
                      <option>Product Feedback</option>
                      <option>Technical Issue</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="ct-field">
                  <label className="ct-field__label">Preferred Contact</label>
                  <div className="ct-radios">
                    {["email", "phone"].map((method) => (
                      <label key={method} className={`ct-radio ${form.contactMethod === method ? "ct-radio--active" : ""}`}>
                        <input type="radio" name="contactMethod" value={method} checked={form.contactMethod === method} onChange={handleChange} style={{ display: "none" }} />
                        {method === "email" ? <FaEnvelope /> : <FaPhone />}
                        <span>{method.charAt(0).toUpperCase() + method.slice(1)}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="ct-field">
                <label className="ct-field__label">Your Message *</label>
                <div className="ct-field__input-wrap ct-field__input-wrap--textarea">
                  <FaCommentDots className="ct-field__icon ct-field__icon--top" />
                  <textarea
                    name="message" placeholder="Tell us in detail what's on your mind..."
                    value={form.message} onChange={handleChange} required
                    className="ct-field__input ct-field__textarea" rows={5}
                  />
                </div>
              </div>

              {/* Character count hint */}
              <p className="ct-char-hint">{form.message.length} characters</p>

              <button type="submit" disabled={loading} className={`ct-submit-btn ${loading ? "ct-submit-btn--loading" : ""}`}>
                {loading ? (
                  <><span className="ct-spinner" /> Sending...</>
                ) : (
                  <> 🚀 Send Message</>
                )}
              </button>
            </form>
          </div>

          {/* FAQ */}
          <div className="ct-faq">
            <span className="ct-badge">❓ FAQ</span>
            <h2 className="ct-faq-title">Frequently Asked Questions</h2>
            <div className="ct-faq__list">
              {faqs.map((f, i) => (
                <div key={i} className={`ct-faq__item ${openFaq === i ? "ct-faq__item--open" : ""}`}>
                  <button className="ct-faq__q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{f.q}</span>
                    <span className="ct-faq__arrow">{openFaq === i ? "▲" : "▼"}</span>
                  </button>
                  {openFaq === i && (
                    <div className="ct-faq__a">{f.a}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="ct-map">
              <div className="ct-map__inner">
                <FaMapMarkerAlt className="ct-map__pin" />
                <p className="ct-map__text">Pune, Maharashtra</p>
                <p className="ct-map__sub">India</p>
              </div>
            </div>
          </div>

        </section>

        {/* ── CTA ── */}
        <section className="ct-cta">
          <h2 className="ct-cta__title">Not Found What You're Looking For?</h2>
          <p className="ct-cta__sub">Explore our services page or browse all products — we're sure you'll find what you need.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/services" className="ct-btn ct-btn--white">View Our Services</a>
            <a href="/" className="ct-btn ct-btn--outline">Browse Products →</a>
          </div>
        </section>

        <footer className="ct-footer">
          © 2025 CompareWise. All rights reserved. Buy Smart. Save Big.
        </footer>

        <ToastContainer />
      </div>

      <style>{`
        .ct-root { font-family: 'Roboto', sans-serif; color: #1a1a2e; overflow-x: hidden; background: #f0fdf4; }

        .ct-blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.3; pointer-events: none; }
        .cb1 { width: 420px; height: 420px; background: #6ee7b7; top: -80px; left: -100px; }
        .cb2 { width: 300px; height: 300px; background: #34d399; top: 160px; right: -60px; }

        .ct-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.3);
          color: #065f46; padding: 5px 14px; border-radius: 999px;
          font-size: 0.82rem; font-weight: 600; margin-bottom: 14px;
        }

        /* HERO */
        .ct-hero {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #f0fdf4 100%);
          padding: 110px 8% 80px; text-align: center;
        }
        .ct-hero__inner { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; }
        .ct-hero__title {
          font-size: clamp(2rem, 4.5vw, 3.6rem); font-weight: 800; color: #064e3b;
          line-height: 1.2; margin-bottom: 20px; letter-spacing: -1px;
        }
        .ct-accent {
          background: linear-gradient(135deg, #059669, #34d399);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .ct-hero__sub { font-size: 1.05rem; color: #374151; line-height: 1.8; max-width: 580px; margin: 0 auto 28px; }
        .ct-hero__socials { display: flex; gap: 12px; justify-content: center; }
        .ct-social {
          width: 42px; height: 42px; border-radius: 50%;
          background: white; border: 1.5px solid #d1fae5;
          display: flex; align-items: center; justify-content: center;
          color: #059669; font-size: 1.1rem; text-decoration: none;
          transition: all 0.25s; box-shadow: 0 4px 12px rgba(5,150,105,0.12);
        }
        .ct-social:hover { background: #059669; color: white; transform: translateY(-3px); box-shadow: 0 8px 22px rgba(5,150,105,0.35); }

        /* INFO CARDS */
        .ct-info-section {
          display: flex; flex-wrap: wrap; gap: 20px;
          padding: 48px 8%; background: white; justify-content: center;
        }
        .ct-info-card {
          flex: 1; min-width: 220px; max-width: 280px;
          background: var(--ci-bg); border-radius: 20px;
          padding: 24px 20px; display: flex; align-items: flex-start; gap: 16px;
          border: 1px solid rgba(0,0,0,0.06); box-shadow: 0 4px 16px rgba(0,0,0,0.05);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .ct-info-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.1); }
        .ct-info-card__icon {
          width: 44px; height: 44px; border-radius: 12px; background: white;
          display: flex; align-items: center; justify-content: center;
          color: var(--ci-accent); font-size: 1.2rem; flex-shrink: 0;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        }
        .ct-info-card__label { font-size: 0.75rem; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
        .ct-info-card__value { font-size: 0.92rem; font-weight: 700; color: #064e3b; margin-bottom: 2px; }
        .ct-info-card__sub { font-size: 0.8rem; color: #6b7280; }

        /* MAIN: FORM + FAQ */
        .ct-main {
          display: flex; gap: 40px; padding: 60px 8%; align-items: flex-start; flex-wrap: wrap;
          background: #f0fdf4;
        }
        .ct-form-wrap {
          flex: 1.2; min-width: 300px;
          background: white; border-radius: 24px; padding: 40px 36px;
          border: 1px solid #d1fae5; box-shadow: 0 8px 40px rgba(5,150,105,0.08);
        }
        .ct-form-header { margin-bottom: 28px; }
        .ct-form-title { font-size: 1.6rem; font-weight: 800; color: #064e3b; margin-bottom: 6px; }
        .ct-form-sub { font-size: 0.9rem; color: #6b7280; }

        .ct-form { display: flex; flex-direction: column; gap: 20px; }
        .ct-form__row { display: flex; gap: 16px; flex-wrap: wrap; }
        .ct-form__row > .ct-field { flex: 1; min-width: 180px; }

        .ct-field { display: flex; flex-direction: column; gap: 6px; }
        .ct-field__label { font-size: 0.82rem; font-weight: 600; color: #374151; }
        .ct-field__input-wrap {
          display: flex; align-items: center;
          border: 1.5px solid #d1fae5; border-radius: 12px; padding: 10px 14px;
          background: #f9fafb; gap: 10px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ct-field__input-wrap:focus-within {
          border-color: #059669; box-shadow: 0 0 0 3px rgba(5,150,105,0.12);
          background: white;
        }
        .ct-field__input-wrap--textarea { align-items: flex-start; }
        .ct-field__icon { color: #059669; font-size: 0.95rem; flex-shrink: 0; }
        .ct-field__icon--top { margin-top: 3px; }
        .ct-field__input {
          flex: 1; border: none; outline: none; background: transparent;
          font-size: 0.9rem; color: #1a1a2e; font-family: inherit;
        }
        .ct-field__input::placeholder { color: #9ca3af; }
        .ct-field__select { cursor: pointer; }
        .ct-field__textarea { resize: none; line-height: 1.6; }

        .ct-radios { display: flex; gap: 12px; }
        .ct-radio {
          flex: 1; display: flex; align-items: center; justify-content: center;
          gap: 8px; padding: 10px 16px; border-radius: 10px;
          border: 1.5px solid #d1fae5; cursor: pointer;
          font-size: 0.88rem; font-weight: 500; color: #374151;
          transition: all 0.2s; background: #f9fafb;
        }
        .ct-radio--active { background: #ecfdf5; border-color: #059669; color: #059669; font-weight: 600; }
        .ct-radio:hover { border-color: #059669; }

        .ct-char-hint { font-size: 0.75rem; color: #9ca3af; text-align: right; margin-top: -12px; }

        .ct-submit-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 14px; border-radius: 999px; border: none; cursor: pointer;
          font-weight: 700; font-size: 1rem; font-family: inherit;
          background: linear-gradient(135deg, #059669, #10b981);
          color: white; box-shadow: 0 6px 20px rgba(5,150,105,0.4);
          transition: all 0.25s;
        }
        .ct-submit-btn:hover:not(.ct-submit-btn--loading) { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(5,150,105,0.5); }
        .ct-submit-btn--loading { opacity: 0.7; cursor: not-allowed; }
        .ct-spinner {
          width: 18px; height: 18px; border-radius: 50%;
          border: 2.5px solid rgba(255,255,255,0.3);
          border-top-color: white;
          animation: ctSpin 0.7s linear infinite; display: inline-block;
        }
        @keyframes ctSpin { to { transform: rotate(360deg); } }

        /* FAQ */
        .ct-faq { flex: 1; min-width: 280px; }
        .ct-faq-title { font-size: 1.6rem; font-weight: 800; color: #064e3b; margin-bottom: 20px; }
        .ct-faq__list { display: flex; flex-direction: column; gap: 12px; margin-bottom: 32px; }
        .ct-faq__item {
          background: white; border-radius: 14px; border: 1px solid #d1fae5;
          overflow: hidden; box-shadow: 0 2px 12px rgba(5,150,105,0.06);
          transition: box-shadow 0.2s;
        }
        .ct-faq__item--open { box-shadow: 0 6px 24px rgba(5,150,105,0.12); }
        .ct-faq__q {
          width: 100%; display: flex; justify-content: space-between;
          align-items: center; padding: 16px 20px; background: none; border: none;
          cursor: pointer; font-size: 0.92rem; font-weight: 600; color: #064e3b;
          font-family: inherit; text-align: left; gap: 12px;
        }
        .ct-faq__arrow { font-size: 0.75rem; color: #059669; flex-shrink: 0; }
        .ct-faq__a {
          padding: 0 20px 16px; font-size: 0.87rem; color: #6b7280; line-height: 1.6;
          animation: ctFadeIn 0.25s ease;
        }
        @keyframes ctFadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }

        /* MAP */
        .ct-map {
          background: linear-gradient(135deg, #ecfdf5, #d1fae5);
          border-radius: 20px; border: 1px solid #a7f3d0;
          padding: 36px; text-align: center;
          box-shadow: 0 4px 20px rgba(5,150,105,0.08);
        }
        .ct-map__pin { font-size: 2.4rem; color: #059669; margin-bottom: 12px; }
        .ct-map__text { font-size: 1rem; font-weight: 700; color: #064e3b; margin-bottom: 4px; }
        .ct-map__sub { font-size: 0.85rem; color: #6b7280; }

        /* CTA */
        .ct-cta {
          background: linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%);
          padding: 80px 8%; text-align: center;
        }
        .ct-cta__title { font-size: clamp(1.6rem, 3.5vw, 2.6rem); font-weight: 800; color: white; margin-bottom: 12px; }
        .ct-cta__sub { font-size: 1rem; color: #a7f3d0; margin-bottom: 32px; }
        .ct-btn {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 14px 32px; border-radius: 999px; font-weight: 700;
          font-size: 1rem; text-decoration: none; transition: all 0.25s;
        }
        .ct-btn--white { background: white; color: #059669; box-shadow: 0 4px 20px rgba(0,0,0,0.15); }
        .ct-btn--white:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .ct-btn--outline { background: rgba(255,255,255,0.15); color: white; border: 2px solid rgba(255,255,255,0.5); }
        .ct-btn--outline:hover { background: rgba(255,255,255,0.25); transform: translateY(-3px); }

        .ct-footer { background: #064e3b; text-align: center; padding: 24px; color: #6ee7b7; font-size: 0.85rem; }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .ct-hero { padding: 100px 6% 60px; }
          .ct-main { flex-direction: column; padding: 40px 6%; }
          .ct-form-wrap { padding: 28px 20px; }
          .ct-form__row { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
