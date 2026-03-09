"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingCart, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useShop } from "@/context/ShopContext";

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useShop();

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const total = subtotal; // add shipping or taxes here if needed

    return (
        <div className="min-h-[70vh] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-black text-gray-900 mb-8 border-b pb-4">Shopping Cart</h1>

                {cart.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                        <ShoppingCart size={64} className="text-gray-300 mb-4" />
                        <p className="text-gray-500 text-lg mb-6">Your cart is currently empty.</p>
                        <Link
                            href="/"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded transition-all shadow-md transform hover:scale-105"
                        >
                            RETURN TO SHOP
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">
                        <div className="w-full lg:w-2/3 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-gray-500 font-bold text-sm uppercase">
                                            <th className="p-4 border-b">Product</th>
                                            <th className="p-4 border-b">Price</th>
                                            <th className="p-4 border-b">Quantity</th>
                                            <th className="p-4 border-b">Subtotal</th>
                                            <th className="p-4 border-b"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <AnimatePresence>
                                            {cart.map((item) => (
                                                <motion.tr
                                                    key={item.id}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0, scale: 0.9 }}
                                                    className="border-b hover:bg-gray-50 transition-colors"
                                                >
                                                    <td className="p-4 flex items-center gap-4">
                                                        <div className="relative w-16 h-16 border rounded bg-white overflow-hidden flex-shrink-0">
                                                            <Image
                                                                src={item.images[0] || 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5'}
                                                                alt={item.name}
                                                                fill
                                                                className="object-cover p-1"
                                                            />
                                                        </div>
                                                        <Link href={`/products/${item.id}`} className="font-semibold text-gray-800 hover:text-blue-600 text-sm line-clamp-2">
                                                            {item.name}
                                                        </Link>
                                                    </td>
                                                    <td className="p-4 font-bold text-gray-700 text-sm">
                                                        ৳ {item.price.toLocaleString()}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center border rounded bg-white w-24 overflow-hidden shadow-sm">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition-colors"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="w-full text-center text-sm font-bold">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition-colors"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 font-black text-blue-600 text-sm">
                                                        ৳ {(item.price * item.quantity).toLocaleString()}
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        <button
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all"
                                                            title="Remove item"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </td>
                                                </motion.tr>
                                            ))}
                                        </AnimatePresence>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Cart Totals */}
                        <div className="w-full lg:w-1/3">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                                <h2 className="text-xl font-black text-gray-900 border-b pb-4 mb-6 uppercase">Cart Totals</h2>

                                <div className="flex justify-between items-center mb-4 text-sm font-semibold text-gray-600">
                                    <span>Subtotal</span>
                                    <span>৳ {subtotal.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between items-center border-t border-b py-4 mb-6">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-black text-blue-600 tracking-tighter">৳ {total.toLocaleString()}</span>
                                </div>

                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded flex items-center justify-center gap-2 transition-all shadow-md transform hover:-translate-y-1">
                                    PROCEED TO CHECKOUT <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
