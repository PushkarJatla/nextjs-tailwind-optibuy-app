"use client";
import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaBookmark, FaTrash, FaShoppingCart, FaArrowLeft } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function WishlistPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removing, setRemoving] = useState(null);

    const myName = session?.user?.name;
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
    const handleLogout = () => { signOut({ callbackUrl: "/landing" }); setDropdownOpen(false); };

    // Auth guard
    useEffect(() => {
        if (status === "unauthenticated") {
            router.replace("/landing");
        }
    }, [status, router]);

    // Fetch wishlist
    useEffect(() => {
        if (status !== "authenticated") return;
        const fetchWishlist = async () => {
            setLoading(true);
            try {
                const res = await fetch("/api/user/wishlist");
                const data = await res.json();
                setWishlist(Array.isArray(data.wishlist) ? data.wishlist : []);
            } catch (err) {
                toast.error("Failed to load wishlist");
            } finally {
                setLoading(false);
            }
        };
        fetchWishlist();
    }, [status]);

    const handleRemove = async (productId) => {
        setRemoving(productId);
        try {
            const res = await fetch("/api/user/wishlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId }),
            });
            const data = await res.json();
            if (res.ok && data.action === "removed") {
                setWishlist((prev) => prev.filter((p) => p.id !== productId));
                toast.success("Removed from Wishlist");
            } else {
                toast.error("Failed to remove");
            }
        } catch {
            toast.error("Something went wrong");
        } finally {
            setRemoving(null);
        }
    };

    if (status === "loading" || status === "unauthenticated") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-white">
                <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-amber-500 border-solid" />
            </div>
        );
    }

    return (
        <>
            <Navbar handleLogout={handleLogout} toggleDropdown={toggleDropdown} myName={myName} dropdownOpen={dropdownOpen} />

            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-white pt-4">

                {/* ── HEADER ── */}
                <div className="wl-header">
                    <div className="wl-header__inner">
                        <div className="wl-header__left">
                            <div className="wl-header__icon-wrap">
                                <FaBookmark className="wl-header__icon" />
                            </div>
                            <div>
                                <h1 className="wl-header__title">My Wishlist</h1>
                                <p className="wl-header__sub">
                                    {wishlist.length === 0
                                        ? "No saved products yet"
                                        : `${wishlist.length} saved product${wishlist.length > 1 ? "s" : ""}`}
                                </p>
                            </div>
                        </div>
                        <Link href="/" className="wl-back-btn">
                            <FaArrowLeft />
                            Browse Products
                        </Link>
                    </div>
                </div>

                {/* ── CONTENT ── */}
                <div className="wl-content">

                    {loading ? (
                        <div className="wl-loading">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="wl-skeleton" />
                            ))}
                        </div>
                    ) : wishlist.length === 0 ? (
                        <div className="wl-empty">
                            <div className="wl-empty__icon">🔖</div>
                            <h2 className="wl-empty__title">Your Wishlist is Empty</h2>
                            <p className="wl-empty__sub">
                                Browse products and click the <FaBookmark style={{ display: "inline", color: "#f59e0b", verticalAlign: "middle" }} /> bookmark icon to save items for later.
                            </p>
                            <Link href="/" className="wl-empty__cta">
                                🛒 Start Browsing
                            </Link>
                        </div>
                    ) : (
                        <div className="wl-grid">
                            {wishlist.map((product) => (
                                <div key={product.id} className="wl-card">

                                    {/* Remove button */}
                                    <button
                                        className="wl-card__remove"
                                        onClick={() => handleRemove(product.id)}
                                        disabled={removing === product.id}
                                        title="Remove from Wishlist"
                                    >
                                        {removing === product.id ? (
                                            <span className="wl-card__remove-spin" />
                                        ) : (
                                            <FaTrash />
                                        )}
                                    </button>

                                    {/* Wishlist badge */}
                                    <div className="wl-card__badge">
                                        <FaBookmark /> Saved
                                    </div>

                                    {/* Image */}
                                    <div className="wl-card__img-wrap">
                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            className="wl-card__img"
                                            onError={(e) => { e.target.src = "https://via.placeholder.com/200?text=No+Image"; }}
                                        />
                                    </div>

                                    {/* Info */}
                                    <div className="wl-card__body">
                                        <h3 className="wl-card__name">{product.name}</h3>

                                        <div className="wl-card__meta">
                                            <span className="wl-card__price">₹{Number(product.price).toLocaleString("en-IN")}</span>
                                            <span className="wl-card__rating">⭐ {Number(product.rating).toFixed(1)}</span>
                                        </div>

                                        <div className="wl-card__badges">
                                            <span className="wl-card__site">{product.site}</span>
                                            <span className="wl-card__category">{product.category}</span>
                                        </div>

                                        <div className="wl-card__likes">❤️ {product.likes ?? 0} likes</div>

                                        <a
                                            href={product.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="wl-card__buy"
                                        >
                                            <FaShoppingCart />
                                            Buy on {product.site}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <footer className="wl-footer">
                    © 2025 CompareWise. All rights reserved. Buy Smart. Save Big.
                </footer>
            </div>

            <ToastContainer />

            <style>{`
        /* HEADER */
        .wl-header {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fbbf24 100%);
          padding: 24px 6% 28px;
          border-bottom: 1px solid #fde68a;
          box-shadow: 0 4px 20px rgba(245,158,11,0.12);
        }
        .wl-header__inner {
          max-width: 1200px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;
        }
        .wl-header__left { display: flex; align-items: center; gap: 16px; }
        .wl-header__icon-wrap {
          width: 56px; height: 56px; border-radius: 16px;
          background: white; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px rgba(245,158,11,0.25);
        }
        .wl-header__icon { font-size: 1.6rem; color: #f59e0b; }
        .wl-header__title { font-size: 1.8rem; font-weight: 800; color: #78350f; line-height: 1; margin-bottom: 4px; font-family: 'Roboto', sans-serif; }
        .wl-header__sub { font-size: 0.88rem; color: #92400e; font-family: 'Roboto', sans-serif; }
        .wl-back-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 10px 20px; border-radius: 999px;
          background: white; color: #059669; font-weight: 600; font-size: 0.88rem;
          text-decoration: none; border: 1.5px solid #d1fae5;
          box-shadow: 0 2px 10px rgba(5,150,105,0.12);
          transition: all 0.2s; font-family: 'Roboto', sans-serif;
        }
        .wl-back-btn:hover { background: #ecfdf5; transform: translateY(-2px); box-shadow: 0 6px 18px rgba(5,150,105,0.2); }

        /* CONTENT */
        .wl-content { max-width: 1200px; margin: 0 auto; padding: 40px 6% 60px; }

        /* LOADING SKELETONS */
        .wl-loading { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }
        .wl-skeleton {
          height: 380px; border-radius: 20px;
          background: linear-gradient(90deg, #fef3c7 25%, #fde68a 50%, #fef3c7 75%);
          background-size: 200% 100%;
          animation: wlShimmer 1.4s infinite;
        }
        @keyframes wlShimmer { to { background-position: -200% 0; } }

        /* EMPTY STATE */
        .wl-empty {
          text-align: center; padding: 80px 20px;
          display: flex; flex-direction: column; align-items: center; gap: 16px;
        }
        .wl-empty__icon { font-size: 5rem; animation: wlBounce 2s ease-in-out infinite; }
        @keyframes wlBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .wl-empty__title { font-size: 1.6rem; font-weight: 800; color: #78350f; font-family: 'Roboto', sans-serif; }
        .wl-empty__sub { font-size: 0.95rem; color: #92400e; max-width: 400px; line-height: 1.6; font-family: 'Roboto', sans-serif; }
        .wl-empty__cta {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 32px; border-radius: 999px;
          background: linear-gradient(135deg, #059669, #10b981);
          color: white; font-weight: 700; font-size: 1rem; text-decoration: none;
          box-shadow: 0 6px 20px rgba(5,150,105,0.35); transition: all 0.25s;
          font-family: 'Roboto', sans-serif;
        }
        .wl-empty__cta:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(5,150,105,0.45); }

        /* GRID */
        .wl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }

        /* CARD */
        .wl-card {
          background: white; border-radius: 24px;
          border: 1px solid #fde68a;
          box-shadow: 0 4px 20px rgba(245,158,11,0.08);
          overflow: hidden; position: relative;
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex; flex-direction: column;
          font-family: 'Roboto', sans-serif;
        }
        .wl-card:hover { transform: translateY(-5px); box-shadow: 0 16px 48px rgba(245,158,11,0.2); }

        .wl-card__remove {
          position: absolute; top: 12px; right: 12px; z-index: 10;
          width: 34px; height: 34px; border-radius: 50%;
          background: white; border: 1.5px solid #fecaca;
          color: #ef4444; font-size: 0.85rem;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all 0.2s;
          box-shadow: 0 2px 8px rgba(239,68,68,0.15);
        }
        .wl-card__remove:hover { background: #ef4444; color: white; transform: scale(1.1); }
        .wl-card__remove:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .wl-card__remove-spin {
          width: 14px; height: 14px; border-radius: 50%;
          border: 2px solid rgba(239,68,68,0.3); border-top-color: #ef4444;
          animation: wlSpin 0.7s linear infinite;
        }
        @keyframes wlSpin { to { transform: rotate(360deg); } }

        .wl-card__badge {
          position: absolute; top: 12px; left: 12px; z-index: 10;
          display: inline-flex; align-items: center; gap: 5px;
          background: #f59e0b; color: white;
          font-size: 0.72rem; font-weight: 700;
          padding: 4px 10px; border-radius: 999px;
          box-shadow: 0 2px 8px rgba(245,158,11,0.4);
        }

        .wl-card__img-wrap {
          background: linear-gradient(135deg, #fffbeb, #fef3c7);
          padding: 20px; display: flex; align-items: center; justify-content: center;
          height: 200px;
        }
        .wl-card__img { max-width: 100%; max-height: 160px; object-fit: contain; }

        .wl-card__body { padding: 16px 18px 20px; flex: 1; display: flex; flex-direction: column; gap: 8px; }
        .wl-card__name { font-size: 0.95rem; font-weight: 700; color: #1a1a2e; line-height: 1.3; }
        .wl-card__meta { display: flex; align-items: center; justify-content: space-between; }
        .wl-card__price { font-size: 1.3rem; font-weight: 800; color: #059669; }
        .wl-card__rating { font-size: 0.82rem; color: #6b7280; }
        .wl-card__badges { display: flex; gap: 6px; flex-wrap: wrap; }
        .wl-card__site {
          font-size: 0.72rem; font-weight: 600; padding: 3px 10px; border-radius: 999px;
          background: #dbeafe; color: #1d4ed8;
        }
        .wl-card__category {
          font-size: 0.72rem; font-weight: 600; padding: 3px 10px; border-radius: 999px;
          background: #d1fae5; color: #065f46;
        }
        .wl-card__likes { font-size: 0.8rem; color: #6b7280; }
        .wl-card__buy {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 11px; border-radius: 999px; margin-top: auto;
          background: linear-gradient(135deg, #f59e0b, #fbbf24);
          color: white; font-weight: 700; font-size: 0.88rem;
          text-decoration: none; transition: all 0.25s;
          box-shadow: 0 4px 14px rgba(245,158,11,0.3);
        }
        .wl-card__buy:hover { transform: translateY(-2px); box-shadow: 0 8px 22px rgba(245,158,11,0.45); }

        /* FOOTER */
        .wl-footer {
          background: #064e3b; text-align: center; padding: 24px;
          color: #6ee7b7; font-size: 0.85rem; font-family: 'Roboto', sans-serif;
        }

        @media (max-width: 640px) {
          .wl-grid { grid-template-columns: 1fr 1fr; }
          .wl-card__img-wrap { height: 140px; padding: 12px; }
          .wl-card__price { font-size: 1.1rem; }
        }
      `}</style>
        </>
    );
}
