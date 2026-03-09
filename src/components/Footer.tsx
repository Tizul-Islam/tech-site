import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1C202B] text-gray-300 pt-16 pb-8 border-t-4 border-blue-600 mt-20">
            <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand / Contact Info */}
                <div className="space-y-4">
                    <Link href="/">
                        <span className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
                            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text">TECH</span>
                            DIVERSITY
                        </span>
                    </Link>
                    <p className="text-sm leading-relaxed mt-4">
                        We mainly import goods from overseas. If anything crosses your mind feel free to knock us.
                    </p>
                    <div className="flex flex-col gap-2 mt-4 text-sm">
                        <span className="flex items-center gap-2">
                            <MapPin size={16} className="text-blue-500" />
                            Multiplan Center, Dhaka
                        </span>
                        <span className="flex items-center gap-2">
                            <Phone size={16} className="text-blue-500" />
                            +8801970XXXXXX
                        </span>
                        <span className="flex items-center gap-2">
                            <Mail size={16} className="text-blue-500" />
                            info@techdiversitybd.com
                        </span>
                    </div>
                </div>

                {/* Useful Links */}
                <div>
                    <h3 className="text-white font-bold text-lg mb-6 border-b border-gray-700 pb-2">USEFUL LINKS</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/privacy" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
                        <li><Link href="/warranty" className="hover:text-blue-500 transition-colors">Warranty Policy</Link></li>
                        <li><Link href="/refund" className="hover:text-blue-500 transition-colors">Refund & Returns Policy</Link></li>
                        <li><Link href="/cookie" className="hover:text-blue-500 transition-colors">Cookie Policy</Link></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="text-white font-bold text-lg mb-6 border-b border-gray-700 pb-2">SUPPORT</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/track-order" className="hover:text-blue-500 transition-colors">Track Your Order</Link></li>
                        <li><Link href="/request-product" className="hover:text-blue-500 transition-colors">Request Product</Link></li>
                        <li><Link href="/terms" className="hover:text-blue-500 transition-colors">Terms & Conditions</Link></li>
                        <li><Link href="/contact" className="hover:text-blue-500 transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-white font-bold text-lg mb-6 border-b border-gray-700 pb-2">NEWSLETTER</h3>
                    <p className="text-sm mb-4">Subscribe to gets discounts and latest updates.</p>
                    <form className="flex">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="w-full px-4 py-2 border-0 focus:outline-none text-gray-900 text-sm"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-4 py-2 text-sm font-semibold"
                        >
                            SUBSCRIBE
                        </button>
                    </form>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} TECH DIVERSITY BD. All Rights Reserved.</p>
                <div className="flex gap-2 opacity-50">
                    Payment Methods
                </div>
            </div>
        </footer>
    );
}
