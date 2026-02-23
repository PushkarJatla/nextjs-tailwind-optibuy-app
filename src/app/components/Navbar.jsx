"use client";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaBookmark } from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ handleLogout, toggleDropdown, myName, dropdownOpen }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const isLoggedIn = !!myName;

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
        <header className="bg-emerald-200 shadow-md px-6 py-3 text-green-900 font-semibold sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 no-underline group">
                    <img
                        src="/shopping-bag.png"
                        alt="CompareWise Logo"
                        className="w-10 h-10 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-emerald-700 group-hover:text-emerald-900 transition-colors">
                            CompareWise
                        </span>
                        <span className="text-xs font-light text-gray-500 -mt-1 hidden sm:block">
                            Buy Smart. Save Big.
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav Links */}
                <nav className="hidden lg:flex items-center space-x-8">
                    <Link href="/products" className="hover:text-emerald-700 transition">Home</Link>
                    <Link href="/about" className="hover:text-emerald-700 transition">About</Link>
                    <Link href="/services" className="hover:text-emerald-700 transition">Services</Link>
                    <Link href="/contact" className="hover:text-emerald-700 transition">Contact</Link>
                </nav>

                {/* Right Side Actions (Desktop) */}
                <div className="hidden lg:flex items-center gap-4">
                    {isLoggedIn ? (
                        <div className="relative flex items-center gap-3">
                            <Link
                                href="/wishlist"
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 rounded-full border border-amber-300 text-amber-700 hover:bg-amber-200 transition-all duration-200 text-sm font-semibold"
                                title="My Wishlist"
                            >
                                <FaBookmark className="text-amber-500 text-sm" />
                                <span>My Wishlist</span>
                            </Link>
                            <span className="text-sm font-medium">Welcome, {myName.split(" ")[0]}</span>
                            <FaUserCircle
                                className="text-emerald-700 text-3xl cursor-pointer"
                                onClick={toggleDropdown}
                            />
                            {dropdownOpen && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-xl rounded-lg border border-emerald-100 z-50 py-1 overflow-hidden">
                                    <Link
                                        href="/wishlist"
                                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 transition"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <FaBookmark className="text-amber-500 text-xs" />
                                        My Wishlist
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full shadow-lg hover:from-emerald-700 hover:to-green-700 transition-all active:scale-95 font-bold"
                        >
                            <FaUserCircle className="text-xl" />
                            <span>Login</span>
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden p-2 text-emerald-800 text-2xl focus:outline-none"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 top-[64px] bg-white z-40 lg:hidden flex flex-col p-6 animate-in slide-in-from-top duration-300">
                    <nav className="flex flex-col space-y-4 text-lg">
                        <Link href="/products" className="py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link href="/about" className="py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>About</Link>
                        <Link href="/services" className="py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Services</Link>
                        <Link href="/contact" className="py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Contact</Link>

                        {isLoggedIn ? (
                            <>
                                <Link href="/wishlist" className="py-2 border-b border-gray-100 flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                                    <FaBookmark className="text-amber-500" /> My Wishlist
                                </Link>
                                <div className="py-4">
                                    <p className="text-sm text-gray-500 mb-2">Logged in as</p>
                                    <p className="font-bold text-emerald-700">{myName}</p>
                                </div>
                                <button
                                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                                    className="w-full py-3 bg-red-50 text-red-600 rounded-lg font-bold"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="mt-4 flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white rounded-lg font-bold"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <FaUserCircle className="text-xl" />
                                Login
                            </Link>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};


export default Navbar;
