"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { Product, useShop } from "@/context/ShopContext";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useShop();
    const [isHovered, setIsHovered] = useState(false);

    const inWishlist = isInWishlist(product.id);

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        if (inWishlist) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white border rounded-lg hover:shadow-xl transition-all overflow-hidden group relative flex flex-col h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Discount Badge */}
            {product.discount && (
                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10 shadow-sm">
                    -{product.discountPercent}%
                </span>
            )}

            {/* Image Container */}
            <Link href={`/products/${product.id}`} className="block relative w-full pt-[100%] overflow-hidden bg-gray-50 mb-2">
                <Image
                    src={isHovered && product.images.length > 1 ? product.images[1] : product.images[0]}
                    alt={product.name}
                    fill
                    className="object-contain p-4 mix-blend-multiply transition-all duration-500 group-hover:scale-105"
                />

                {/* Hover Actions */}
                <div
                    className="absolute inset-x-0 bottom-4 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0"
                >
                    <button
                        onClick={handleAddToCart}
                        className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 shadow-lg tooltip-btn"
                        title="Add to Cart"
                    >
                        <ShoppingCart size={18} />
                    </button>
                    <button
                        onClick={handleWishlist}
                        className={`p-2 rounded-full shadow-lg tooltip-btn transition-colors ${inWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-500'}`}
                        title="Add to Wishlist"
                    >
                        <Heart size={18} fill={inWishlist ? "currentColor" : "none"} />
                    </button>
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-grow text-center">
                {/* Category & Status */}
                <div className="flex justify-center items-center text-xs text-gray-500 mb-2 gap-2">
                    <span>{product.category}</span>
                    <span>•</span>
                    <span className={product.status === "In Stock" ? "text-green-600" : "text-orange-500"}>
                        {product.status}
                    </span>
                </div>

                {/* Name */}
                <Link href={`/products/${product.id}`} className="block flex-grow mb-4">
                    <h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors text-sm">
                        {product.name}
                    </h3>
                </Link>

                {/* Price Box */}
                <div className="flex flex-col items-center border-t border-gray-100 pt-3 mt-auto">
                    {product.discount ? (
                        <div className="flex flex-col items-center">
                            <span className="text-gray-400 line-through text-xs font-semibold">
                                ৳ {product.originalPrice.toLocaleString()}
                            </span>
                            <span className="text-gray-900 font-bold text-lg text-blue-600">
                                ৳ {product.price.toLocaleString()}
                            </span>
                        </div>
                    ) : (
                        <span className="text-gray-900 font-bold text-lg text-blue-600">
                            ৳ {product.price.toLocaleString()}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
