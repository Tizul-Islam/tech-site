"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-h-[70vh] bg-gray-50 flex flex-col items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
                <div className="flex gap-4 mb-8 pb-4 border-b">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 text-center font-bold text-lg pb-2 transition-colors ${isLogin ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
                    >
                        LOGIN
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 text-center font-bold text-lg pb-2 transition-colors ${!isLogin ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
                    >
                        REGISTER
                    </button>
                </div>

                {isLogin ? (
                    <motion.form
                        key="login"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-5"
                    >
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Username or email address *</label>
                            <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-blue-500" required />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Password *</label>
                            <input type="password" className="w-full border border-gray-300 rounded p-3 focus:outline-blue-500" required />
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 cursor-pointer" />
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="font-semibold text-blue-600 hover:text-blue-800">Lost your password?</a>
                        </div>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded transition-all shadow-md transform hover:scale-[1.02]">
                            LOG IN
                        </button>
                    </motion.form>
                ) : (
                    <motion.form
                        key="register"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                    >
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Email address *</label>
                            <input type="email" className="w-full border border-gray-300 rounded p-3 focus:outline-blue-500" required />
                        </div>
                        <p className="text-sm text-gray-500 my-4 leading-relaxed">
                            Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <a href="#" className="text-blue-600 hover:underline">privacy policy</a>.
                        </p>
                        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-3 rounded transition-all shadow-md transform hover:scale-[1.02]">
                            REGISTER
                        </button>
                    </motion.form>
                )}
            </motion.div>
        </div>
    );
}
