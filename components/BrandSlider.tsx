"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const brands = [
  { name: "Wurth", image: "/images/brands/wur.jpg" },
  { name: "Castrol", image: "/images/brands/cas.png" },
  { name: "Valvoline", image: "/images/brands/valvo.png" },
  { name: "Mobil", image: "/images/brands/mo.png" },
  { name: "Petromin", image: "/images/brands/petro.png" },
  { name: "Liqui Moly", image: "/images/brands/li.png" },
  { name: "Denso", image: "/images/brands/den.png" },
];

export default function BrandSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let scrollPosition = 0;
    const scrollSpeed = 1; // pixels per frame
    const slideWidth = slider.scrollWidth / 2; // Half because we duplicate brands

    const scroll = () => {
      scrollPosition += scrollSpeed;
      
      if (scrollPosition >= slideWidth) {
        scrollPosition = 0;
      }
      
      slider.scrollLeft = scrollPosition;
      requestAnimationFrame(scroll);
    };

    const animationFrame = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Duplicate brands for seamless loop
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        {/* Section Header */}
        <div className="text-center mb-4">
          <p className="text-orange-600 font-semibold text-sm uppercase tracking-wide mb-2">
            TRUSTED PARTNERS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Authorized & Trusted Brands
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We work with the world's leading automotive brands to ensure quality and reliability for your vehicle.
          </p>
        </div>
      </div>
      
      <div 
        ref={sliderRef}
        className="overflow-hidden whitespace-nowrap"
        style={{ scrollBehavior: 'auto' }}
      >
        <div className="inline-flex gap-8 items-center">
          {duplicatedBrands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="inline-flex items-center justify-center bg-white border border-gray-300 rounded-lg p-6 w-40 h-32 flex-shrink-0"
            >
              <div className="relative w-24 h-24">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
