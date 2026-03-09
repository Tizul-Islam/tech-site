"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Heart, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useShop } from "@/context/ShopContext";

export default function Wishlist() {
    const { wishlist, removeFromWishlist, addToCart } = useShop();

    const handleAddToCart = (product: any) => {
        addToCart(product);
    };

    return (
        <div className="min-h-[70vh] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 mb-8 border-b pb-4">
                    <Heart size={32} className="text-red-500" fill="currentColor" />
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Your Wishlist</h1>
                </div>

                {wishlist.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                        <Heart size={64} className="text-gray-300 mb-4" />
                        <p className="text-gray-500 text-lg mb-6">Your wishlist is currently empty.</p>
                        <Link
                            href="/"
                            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded transition-all shadow-md transform hover:scale-105"
                        >
                            BROWSE PRODUCTS
                        </Link>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead>
                                    <tr className="bg-gray-50 text-gray-500 font-bold text-sm uppercase">
                                        <th className="p-4 border-b">Product</th>
                                        <th className="p-4 border-b">Unit Price</th>
                                        <th className="p-4 border-b">Stock Status</th>
                                        <th className="p-4 border-b"></th>
                                        <th className="p-4 border-b"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {wishlist.map((item) => (
                                            <motion.tr
                                                key={item.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="border-b hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="p-4 flex items-center gap-4">
                                                    <Link href={`/products/${item.id}`} className="relative w-16 h-16 border rounded bg-white overflow-hidden flex-shrink-0 group block">
                                                        <Image
                                                            src={item.images[0] || 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5'}
                                                            alt={item.name}
                                                            fill
                                                            className="object-cover p-1 group-hover:scale-110 transition-transform"
                                                        />
                                                    </Link>
                                                    <Link href={`/products/${item.id}`} className="font-semibold text-gray-800 hover:text-blue-600 text-sm line-clamp-2">
                                                        {item.name}
                                                    </Link>
                                                </td>
                                                <td className="p-4 font-bold text-gray-700 text-sm">
                                                    {item.discount ? (
                                                        <div className="flex flex-col">
                                                            <span className="text-gray-400 line-through text-xs">৳ {item.originalPrice.toLocaleString()}</span>
                                                            <span className="text-blue-600">৳ {item.price.toLocaleString()}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-blue-600">৳ {item.price.toLocaleString()}</span>
                                                    )}
                                                </td>
                                                <td className="p-4 font-semibold text-sm">
                                                    <span className={item.status === 'In Stock' ? 'text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs' : 'text-orange-500 bg-orange-50 px-2 py-1 rounded-full text-xs'}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-center">
                                                    <button
                                                        onClick={() => handleAddToCart(item)}
                                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-xs flex items-center justify-center gap-2 transition-all shadow-sm w-full sm:w-auto"
                                                    >
                                                        <ShoppingCart size={14} /> ADD TO CART
                                                    </button>
                                                </td>
                                                <td className="p-4 text-center">
                                                    <button
                                                        onClick={() => removeFromWishlist(item.id)}
                                                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all shadow-sm border border-transparent hover:border-red-100"
                                                        title="Remove from Wishlist"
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
                )}
            </div>
        </div>
    );
}
