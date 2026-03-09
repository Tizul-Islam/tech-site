"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingCart, Menu, X, Phone, Mail, Facebook, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useShop } from "@/context/ShopContext";

export default function Header() {
    const { cart, wishlist } = useShop();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const categories = [
        { name: "DESKTOP", href: "/category/desktop" },
        { name: "LAPTOP", href: "/category/laptop" },
        { name: "MONITOR", href: "/category/monitor" },
        { name: "OFFICE EQUIPMENT", href: "/category/office-equipment" },
        { name: "NETWORKING", href: "/category/networking" },
        { name: "ACCESSORIES", href: "/category/accessories" },
        { name: "GADGETS", href: "/category/gadgets" },
    ];

    return (
        <header className="w-full relative shadow-sm z-50">
            {/* Top Bar */}
            <div className="bg-[#1C202B] text-gray-300 text-xs py-2 px-4 md:px-8 flex justify-between items-center transition-colors">
                <div className="flex gap-4">
                    <span className="flex items-center gap-1 hover:text-white cursor-pointer"><Phone size={14} /> +8801970XXXXXX</span>
                    <span className="hidden sm:flex items-center gap-1 hover:text-white cursor-pointer"><Mail size={14} /> info@techdiversitybd.com</span>
                </div>
                <div className="flex gap-4 items-center">
                    <span className="flex gap-2">
                        <Facebook size={14} className="hover:text-white cursor-pointer" />
                        <Instagram size={14} className="hover:text-white cursor-pointer" />
                    </span>
                    <span className="hidden sm:block border-l border-gray-600 pl-4 hover:text-white cursor-pointer">CONTACT US</span>
                    <span className="hidden sm:block hover:text-white cursor-pointer">PRIVACY POLICY</span>
                </div>
            </div>

            {/* Main Header */}
            <div className="bg-white px-4 md:px-8 py-4 flex justify-between items-center border-b">
                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
                    <Menu className="text-gray-800" size={24} />
                </button>

                {/* Logo */}
                <div className="flex-shrink-0">
                    <Link href="/">
                        <span className="text-2xl font-bold tracking-tighter text-[#1C202B] flex items-center gap-2">
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">TECH</span>
                            DIVERSITY
                        </span>
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
                    <input
                        type="text"
                        placeholder="Search for products"
                        className="w-full border border-gray-300 rounded-full py-2 px-6 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600">
                        <Search size={20} />
                    </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    <Link href="/login" className="hidden sm:flex items-center gap-2 text-sm font-semibold hover:text-blue-600 transition-colors">
                        <span>LOGIN / REGISTER</span>
                        <User size={20} className="hover:text-blue-600" />
                    </Link>

                    <Link href="/wishlist" className="relative group">
                        <Heart size={24} className="text-gray-700 group-hover:text-red-500 transition-colors" />
                        {wishlist.length > 0 && (
                            <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {wishlist.length}
                            </span>
                        )}
                    </Link>

                    <Link href="/cart" className="relative group flex items-center gap-2">
                        <ShoppingCart size={24} className="text-gray-700 group-hover:text-blue-600 transition-colors" />
                        {totalCartItems > 0 && (
                            <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {totalCartItems}
                            </span>
                        )}
                        <span className="hidden lg:block text-sm font-bold text-gray-700">৳0.00</span>
                    </Link>
                </div>
            </div>

            {/* Navigation (Desktop) */}
            <nav className="hidden md:block bg-white border-b shadow-sm sticky top-0 z-40">
                <ul className="flex justify-center flex-wrap gap-8 text-[13px] font-bold text-gray-800 py-3">
                    {categories.map((cat) => (
                        <li key={cat.name}>
                            <Link href={cat.href} className="hover:text-blue-600 transition-colors tracking-wide">
                                {cat.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Mobile Sidebar Navigation */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black z-40"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                            className="fixed inset-y-0 left-0 w-[280px] bg-white z-50 flex flex-col shadow-xl"
                        >
                            <div className="p-4 flex justify-between items-center border-b bg-[#1C202B] text-white">
                                <span className="font-bold">MENU</span>
                                <button onClick={() => setIsMobileMenuOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-4 border-b">
                                <div className="relative w-full">
                                    <input
                                        type="text"
                                        placeholder="Search for products..."
                                        className="w-full border border-gray-300 rounded py-2 px-3 text-sm focus:outline-none"
                                    />
                                    <Search size={18} className="absolute right-3 top-2.5 text-gray-400" />
                                </div>
                            </div>

                            <ul className="flex-1 overflow-y-auto">
                                {categories.map((cat) => (
                                    <li key={cat.name} className="border-b border-gray-100">
                                        <Link
                                            href={cat.href}
                                            className="block px-6 py-4 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <div className="p-4 border-t bg-gray-50 flex flex-col gap-4">
                                <Link href="/login" className="flex items-center gap-2 text-sm font-semibold" onClick={() => setIsMobileMenuOpen(false)}>
                                    <User size={18} />
                                    LOGIN / REGISTER
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
