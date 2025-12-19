"use client";

import { brands } from "@/data/brands";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Brands() {
  const [visibleBrands, setVisibleBrands] = useState<number[]>([]);
  const brandRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleBrands((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    brandRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="brands" className="py-20 bg-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-4">
          <p className="text-orange-600 font-semibold text-sm uppercase tracking-wide mb-2">
            WE SERVICE ALL MAJOR BRANDS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vehicle Brands We Repair
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our certified technicians are trained to work on all major vehicle brands with manufacturer-approved procedures.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-12">
          {brands.map((brand, index) => (
            <div
              key={brand.id}
              ref={(el) => { brandRefs.current[index] = el; }}
              data-index={index}
              className={`bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-700 hover:-translate-y-1 flex flex-col items-center justify-center group transform ${
                visibleBrands.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative w-24 h-24 mb-3 flex items-center justify-center">
                <Image 
                  src={brand.image} 
                  alt={brand.name}
                  fill
                  className="object-contain transition-all duration-300 p-2"
                />
              </div>
              <p className="text-gray-900 font-semibold text-center text-sm">
                {brand.name}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Message */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            Don&apos;t see your brand?{" "}
            <a href="#location" className="text-blue-600 font-semibold hover:underline">
              Contact us
            </a>{" "}
            — we service all makes and models!
          </p>
        </div>
      </div>
    </section>
  );
}
