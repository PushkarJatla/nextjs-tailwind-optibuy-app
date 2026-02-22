"use client";
import Link from 'next/link';
import React from 'react';
import { FaUserCircle, FaBookmark } from 'react-icons/fa';

const Navbar = ({ handleLogout, toggleDropdown, myName, dropdownOpen }) => {
    const isLoggedIn = !!myName;

    return (
        <header className="bg-emerald-200 shadow-md px-6 py-2 text-green-900 font-semibold">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full">
                <div className="flex items-center justify-between">

                    {/* Logo — navigates to landing page */}
                    <Link href="/" className="flex items-center gap-3 no-underline group">
                        <img
                            src="/shopping-bag.png"
                            alt="CompareWise Logo"
                            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain transition-transform duration-200 group-hover:scale-110"
                        />
                        <div className="flex flex-col">
                            <span className="text-lg sm:text-xl md:text-2xl font-bold text-emerald-700 group-hover:text-emerald-900 transition-colors">
                                CompareWise
                            </span>
                            <span className="text-xs sm:text-sm md:text-base font-light text-gray-500 -mt-1 whitespace-nowrap">
                                Buy Smart. Save Big.
                            </span>
                        </div>
                    </Link>

                    {/* Mobile: Wishlist + Welcome or Login */}
                    <div className="md:hidden flex items-center gap-2">
                        {isLoggedIn ? (
                            <>
                                <Link
                                    href="/wishlist"
                                    className="flex items-center gap-1 px-3 py-1 bg-amber-100 rounded-full border border-amber-300 text-amber-700 hover:bg-amber-200 transition-all duration-200 text-xs sm:text-sm"
                                    title="My Wishlist"
                                >
                                    <FaBookmark className="text-amber-500 text-sm" />
                                    <span className="whitespace-nowrap hidden sm:inline">Wishlist</span>
                                </Link>
                                <h1 className="text-sm sm:text-base md:text-lg lg:text-xl">
                                    Welcome, {myName.split(" ")[0]}
                                </h1>
                                <FaUserCircle className="text-emerald-700 text-2xl sm:text-3xl md:text-4xl" />
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full shadow-lg hover:from-emerald-700 hover:to-green-700 hover:shadow-emerald-200 transition-all duration-300 text-xs sm:text-sm font-bold"
                            >
                                <FaUserCircle className="text-lg" />
                                <span className="whitespace-nowrap">Login</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="mt-4 md:mt-0 flex justify-center md:justify-end space-x-6 text-sm md:text-base">
                    <Link href="/products" className="hover:text-emerald-700 transition">Home</Link>
                    <Link href="/about" className="hover:text-emerald-700 transition">About</Link>
                    <Link href="/services" className="hover:text-emerald-700 transition">Services</Link>
                    <Link href="/contact" className="hover:text-emerald-700 transition">Contact</Link>
                </nav>

                {/* Desktop: Wishlist + Welcome or Login */}
                <div className="relative hidden md:flex items-center gap-3">
                    {isLoggedIn ? (
                        <>
                            <Link
                                href="/wishlist"
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 rounded-full border border-amber-300 text-amber-700 hover:bg-amber-200 transition-all duration-200 text-sm font-semibold"
                                title="My Wishlist"
                            >
                                <FaBookmark className="text-amber-500 text-sm" />
                                <span>My Wishlist</span>
                            </Link>
                            <h1 className="float-right">Welcome, {myName.split(" ")[0]}</h1>
                            <FaUserCircle
                                className="text-emerald-700 text-2xl sm:text-3xl md:text-4xl cursor-pointer"
                                onClick={toggleDropdown}
                            />
                            {dropdownOpen && (
                                <div className="absolute right-0 top-full mt-2 w-36 bg-white shadow-md rounded-md z-10">
                                    <Link
                                        href="/wishlist"
                                        className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-amber-50 text-amber-700"
                                        onClick={() => { }}
                                    >
                                        <FaBookmark className="text-amber-500 text-xs" />
                                        My Wishlist
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-100"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full shadow-lg hover:from-emerald-700 hover:to-green-700 hover:shadow-emerald-200 hover:-translate-y-0.5 transition-all duration-300 font-bold"
                        >
                            <FaUserCircle className="text-xl" />
                            <span className="whitespace-nowrap">Login</span>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
