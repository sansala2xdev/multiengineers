"use client";

import { productCategories } from "@/data/products";
import { Star } from "lucide-react";
import Image from "next/image";

export default function Products() {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {productCategories.map((category) => (
            <div key={category.id} className="grid lg:grid-cols-4 gap-0">
              {/* Category Sidebar */}
              <div className="lg:col-span-1">
                <div className="relative h-[300px] rounded-lg overflow-hidden">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-end p-6">
                    <h3 className="text-white text-2xl font-bold uppercase mb-2">
                      {category.title}
                    </h3>
                    <p className="text-white/90 text-sm mb-6 whitespace-pre-line">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Products - 3 Columns */}
              <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-0">
                {category.products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow group border border-gray-200"
                  >
                    {/* Product Image */}
                    <div className="relative h-48 bg-white flex items-center justify-center p-6 pt-8">
                      <div className="relative w-32 h-32">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-4 pb-8 text-center">
                      <h4 className="text-sm font-semibold text-gray-900 uppercase">
                        {product.name}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
