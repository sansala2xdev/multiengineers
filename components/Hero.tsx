import { Calendar, Phone, ChevronRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-garage.jpeg')" }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />

      {/* Accent Glow */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-orange-500/10 blur-[120px] rounded-full" />

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-white/80 text-sm font-medium">Trusted by 10,000+ Customers</span>
          </div>

          {/* Heading */}
          <h1 className="animate-fade-up-delay-1 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 text-left">
            Expert Vehicle Care
            <br />
            <span className="text-orange-600">You Can Trust</span>
          </h1>

          {/* Subheading */}
          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-white/70 mb-10 max-w-3xl leading-relaxed text-left">
            Reliable & affordable vehicle repairs with certified mechanics. 
            We service all major brands with genuine parts and transparent pricing.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 mb-16">
            <a 
              href="#location" 
              className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 shadow-lg group"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href="tel:+1234567890" 
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 hover:border-white/50 rounded-full px-8 py-4 font-semibold backdrop-blur-sm transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-up-delay-3 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-8 border-t border-white/10 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1">15+</div>
              <div className="text-white/60 text-sm font-medium">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1">10K+</div>
              <div className="text-white/60 text-sm font-medium">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1">50+</div>
              <div className="text-white/60 text-sm font-medium">Expert Mechanics</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1">100%</div>
              <div className="text-white/60 text-sm font-medium">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
