// src/components/HeroSection.jsx

'use client'  // Make sure this file is a client component if you're using hooks

import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="bg-blue-900 text-white py-20 px-4 text-center">
      <div className="container mx-auto">
        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Find Your Next Favorite Book!
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl mb-8">
          Explore a wide range of books for every taste and age. Dive into the world of stories.
        </p>

        {/* Call-to-Action Button */}
        <Link className="bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors" href="/books">
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
