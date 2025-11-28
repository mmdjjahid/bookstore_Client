import CustomerSupport from "@/components/CustomerSupport";
import FeaturedBooks from "@/components/FeaturedBooks";
import HeroSection from "@/components/HeroSection";
import ShopByGenre from "@/components/ShopByGenre";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <FeaturedBooks></FeaturedBooks>
      <ShopByGenre></ShopByGenre>
      <Testimonials></Testimonials>
      <CustomerSupport></CustomerSupport>
    </div>
  );
}
