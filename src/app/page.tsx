import React from "react";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";

export default function Home() {
  const featuredProducts = products.filter(p => ["Keyboard", "Gaming Mouse"].includes(p.category) || p.price > 10000);
  const accessories = products.filter(p => ["Mousepad", "Audio"].includes(p.category));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Hero Banner Section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="relative w-full h-[250px] md:h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-lg bg-gray-900 group">
          <Image
            src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5"
            alt="Hero Banner"
            fill
            className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 text-white bg-gradient-to-t from-gray-900/80 to-transparent">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight drop-shadow-md">
              <span className="text-blue-500">Premium</span> Tech Gear
            </h1>
            <p className="text-lg md:text-2xl font-light mb-8 max-w-2xl text-gray-200">
              Discover the latest and greatest in gaming hardware, networking, and precision accessories.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full text-white font-bold transition-all transform hover:scale-105 shadow-xl">
              SHOP NOW
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories/Products */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-16 mb-20 space-y-20">

        {/* Section 1 */}
        <div className="w-full">
          <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tighter uppercase relative">
              <span className="bg-blue-600 w-2 h-full absolute -left-4 top-0 rounded-full"></span>
              Featured Products
            </h2>
            <button className="text-blue-600 font-semibold text-sm hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <ProductCard key={product.id} product={product as any} />
              ))
            ) : (
              products.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product as any} />
              ))
            )}
          </div>
        </div>

        {/* Section 2 */}
        <div className="w-full">
          <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tighter uppercase relative">
              <span className="bg-indigo-600 w-2 h-full absolute -left-4 top-0 rounded-full"></span>
              Premium Accessories
            </h2>
            <button className="text-indigo-600 font-semibold text-sm hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {accessories.length > 0 ? (
              accessories.map(product => (
                <ProductCard key={product.id} product={product as any} />
              ))
            ) : (
              products.slice(2, 6).map(product => (
                <ProductCard key={product.id} product={product as any} />
              ))
            )}
          </div>
        </div>

      </section>
    </div>
  );
}
