"use client";

import { services } from "@/data/services";
import { ArrowRight, Wrench, Droplet, Disc, Paintbrush, Settings, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const iconMap: { [key: string]: any } = {
  wrench: Wrench,
  droplet: Droplet,
  disc: Disc,
  paintbrush: Paintbrush,
  settings: Settings,
  sparkles: Sparkles
};

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="services" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-4 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-orange-600 font-semibold text-sm uppercase tracking-wide mb-2">
            WHAT WE OFFER
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From routine maintenance to major repairs, we provide comprehensive automotive services with certified technicians and genuine parts.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className={`group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
                }}
              >
                {/* Service Image */}
                <div className="relative h-56 bg-gray-200 overflow-hidden">
                  <Image 
                    src={service.image} 
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 transition-opacity duration-300 group-hover:from-black/70" />
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-orange-600 group-hover:scale-110">
                      <Icon className="w-6 h-6 text-orange-600 transition-colors duration-300 group-hover:text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-orange-600">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4 transition-colors duration-300 group-hover:text-gray-700">{service.description}</p>
                  <button className="flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all duration-300">
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
