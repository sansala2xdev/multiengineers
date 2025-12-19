import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import Products from "@/components/Products";
import BrandSlider from "@/components/BrandSlider";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Brands />
        <Products />
        <BrandSlider />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
