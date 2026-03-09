"use client";

import React, { useState } from "react";
import { PlusCircle, List, Settings, LogOut, Package } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState("add-product");

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row shadow-inner">
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-full md:w-72 bg-[#1C202B] text-white flex flex-col pt-8 pb-4 shrink-0 transition-all border-r border-[#2C3140]"
            >
                <div className="px-8 pb-8 border-b border-[#2C3140] mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-3"><Settings size={22} /> Admin Panel</h2>
                </div>

                <nav className="flex-1 px-4 space-y-2 font-semibold">
                    <button
                        onClick={() => setActiveTab("add-product")}
                        className={`w-full text-left px-6 py-4 rounded-lg flex items-center gap-3 transition-colors ${activeTab === "add-product" ? "bg-blue-600 shadow-md" : "hover:bg-[#2C3140] text-gray-400 hover:text-white"}`}
                    >
                        <PlusCircle size={20} /> Add Product
                    </button>
                    <button
                        onClick={() => setActiveTab("products")}
                        className={`w-full text-left px-6 py-4 rounded-lg flex items-center gap-3 transition-colors ${activeTab === "products" ? "bg-blue-600 shadow-md" : "hover:bg-[#2C3140] text-gray-400 hover:text-white"}`}
                    >
                        <Package size={20} /> Product List
                    </button>
                    <button
                        onClick={() => setActiveTab("categories")}
                        className={`w-full text-left px-6 py-4 rounded-lg flex items-center gap-3 transition-colors ${activeTab === "categories" ? "bg-blue-600 shadow-md" : "hover:bg-[#2C3140] text-gray-400 hover:text-white"}`}
                    >
                        <List size={20} /> Categories
                    </button>
                </nav>

                <div className="px-4 mt-auto">
                    <button className="w-full text-left px-6 py-4 rounded-lg flex items-center gap-3 transition-colors hover:bg-red-500 hover:text-white text-gray-400 font-bold">
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
                {activeTab === "add-product" && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="mb-8 border-b pb-4">
                            <h1 className="text-3xl font-black text-gray-900 leading-tight">Add New Product</h1>
                            <p className="text-gray-500 mt-2">Fill in the product details to add to JSON catalog.</p>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-3xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Product Name *</label>
                                        <input type="text" className="w-full border border-gray-300 p-3 rounded focus:outline-blue-500 text-sm" placeholder="Ex: Gaming Keyboard" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Brand *</label>
                                        <input type="text" className="w-full border border-gray-300 p-3 rounded focus:outline-blue-500 text-sm" placeholder="Ex: Keychron" required />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Price (৳) *</label>
                                        <input type="number" className="w-full border border-gray-300 p-3 rounded focus:outline-blue-500 text-sm" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Original Price (৳)</label>
                                        <input type="number" className="w-full border border-gray-300 p-3 rounded focus:outline-blue-500 text-sm" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Category *</label>
                                        <select className="w-full border border-gray-300 p-3 rounded focus:outline-blue-500 text-sm">
                                            <option>Desktop</option>
                                            <option>Laptop</option>
                                            <option>Monitor</option>
                                            <option>Keyboard</option>
                                            <option>Gaming Mouse</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Images * (Multiple images allowed via URLs or upload)</label>
                                    <div className="border border-dashed border-gray-400 p-8 text-center rounded-lg bg-gray-50 text-gray-500 text-sm cursor-pointer hover:bg-gray-100 transition-colors">
                                        <PlusCircle size={28} className="mx-auto mb-3 text-blue-500" />
                                        Click or drag images to upload (will be stored paths)
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700">Description</label>
                                    <textarea rows={5} className="w-full border border-gray-300 p-3 rounded focus:outline-blue-500 text-sm resize-none" placeholder="Provide product description..."></textarea>
                                </div>

                                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded shadow-md transition-all">
                                    SAVE PRODUCT
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}

                {activeTab !== "add-product" && (
                    <div className="text-center mt-20 text-gray-500 text-lg">
                        This section is under construction.
                    </div>
                )}
            </main>
        </div>
    );
}
