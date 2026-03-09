"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Check, Star, Shield, Truck } from "lucide-react";
import products from "@/data/products.json";
import { useShop, Product } from "@/context/ShopContext";

export default function ProductDetail() {
    const params = useParams();
    const router = useRouter();
    const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useShop();

    const [product, setProduct] = useState<Product | null>(null);
    const [activeImage, setActiveImage] = useState(0);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (params.id) {
            const foundProduct = products.find(p => p.id === params.id) as Product | undefined;
            if (foundProduct) {
                setProduct(foundProduct);
            } else {
                router.push("/404");
            }
        }
    }, [params.id, router]);

    if (!product) return (
        <div className="min-h-[50vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    const inWishlist = isInWishlist(product.id);

    const handleWishlist = () => {
        if (inWishlist) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Breadcrumb Area */}
            <div className="bg-gray-50 py-4 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-500 font-medium">
                    Home <span className="mx-2">/</span> {product.category} <span className="mx-2">/</span> <span className="text-blue-600">{product.brand}</span> <span className="mx-2">/</span> <span className="text-gray-900">{product.name}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-20">

                    {/* Images Section */}
                    <div className="w-full md:w-1/2 flex flex-col gap-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="bg-gray-50 border rounded-2xl overflow-hidden relative aspect-square group"
                        >
                            {product.discount && (
                                <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded shadow-md z-10">
                                    -{product.discountPercent}%
                                </span>
                            )}
                            <Image
                                src={product.images[activeImage] || 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5'}
                                alt={product.name}
                                fill
                                className="object-contain p-8 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                                priority
                            />
                        </motion.div>

                        {/* Thumbnails */}
                        {product.images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                {product.images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`relative w-24 h-24 border-2 rounded-xl overflow-hidden flex-shrink-0 transition-all ${activeImage === i ? 'border-blue-600 shadow-md transform scale-105' : 'border-gray-200 hover:border-blue-400'}`}
                                    >
                                        <Image src={img} alt={`Thumbnail ${i}`} fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Details Section */}
                    <div className="w-full md:w-1/2 flex flex-col gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-2 tracking-tight">
                                {product.name}
                            </h1>

                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6 pb-6 border-b">
                                <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                                    ))}
                                    <span className="text-gray-500 ml-2 font-semibold">({product.reviews} reviews)</span>
                                </div>
                                <span>|</span>
                                <span className="font-semibold">Brand: <span className="text-blue-600">{product.brand}</span></span>
                                <span>|</span>
                                <span className={product.status === "In Stock" ? "text-green-600 font-bold flex items-center gap-1" : "text-orange-500 font-bold"}>
                                    {product.status === "In Stock" && <Check size={16} />} {product.status}
                                </span>
                            </div>

                            {/* Price */}
                            <div className="mb-6 flex items-end gap-3">
                                {product.discount ? (
                                    <>
                                        <span className="text-4xl font-black text-blue-600 tracking-tighter">৳ {product.price.toLocaleString()}</span>
                                        <span className="text-xl text-gray-400 line-through font-semibold mb-1">৳ {product.originalPrice.toLocaleString()}</span>
                                    </>
                                ) : (
                                    <span className="text-4xl font-black text-blue-600 tracking-tighter">৳ {product.price.toLocaleString()}</span>
                                )}
                            </div>

                            {/* Key Features */}
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 mb-8">
                                <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">Key Features</h3>
                                <ul className="space-y-3">
                                    {product.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-700 font-medium">
                                            <span className="bg-blue-100 text-blue-600 p-1 rounded-full mt-0.5"><Check size={12} /></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Add to Cart Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 border-y py-8 mb-8">
                                <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm w-32 shrink-0">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-gray-100 font-bold transition-colors">-</button>
                                    <input type="number" readOnly value={quantity} className="w-full text-center font-bold text-gray-900 focus:outline-none bg-transparent" />
                                    <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:bg-gray-100 font-bold transition-colors">+</button>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-3 transition-all shadow-lg transform hover:-translate-y-1 hover:shadow-xl group"
                                >
                                    <ShoppingCart size={20} className="group-hover:animate-bounce" /> ADD TO CART
                                </button>

                                <button
                                    onClick={handleWishlist}
                                    className={`px-5 py-3 rounded-lg border-2 flex items-center justify-center transition-all shadow-sm ${inWishlist ? 'border-red-500 text-red-500 bg-red-50 hover:bg-red-100' : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'}`}
                                    title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                                >
                                    <Heart size={24} fill={inWishlist ? "currentColor" : "none"} className={inWishlist ? 'animate-pulse' : ''} />
                                </button>
                            </div>

                            {/* Delivery info */}
                            <div className="flex flex-col gap-4 text-sm font-semibold text-gray-600">
                                <div className="flex items-center gap-3"><Truck className="text-blue-500" size={20} /> Cash on delivery available.</div>
                                <div className="flex items-center gap-3"><Shield className="text-green-500" size={20} /> Secure online payment options.</div>
                            </div>

                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
