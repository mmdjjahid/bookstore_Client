import Link from "next/link";

// src/pages/about.jsx
const AboutPage = () => {
  return (
    <div>
      {/* About Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">About Us</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Welcome to BookStore, your number one source for all things books. We're dedicated to providing you the best books, with a focus on dependability, customer service, and uniqueness. Founded in 2023, our passion for books drove us to create a place where book lovers can come together to discover and share their love for reading.
          </p>
          <Link href="/books" className="bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Our mission is to inspire a love for reading and provide an exceptional book shopping experience. We aim to offer a curated selection of books that cater to all interests, whether you’re a fan of thrilling fiction, informative non-fiction, or timeless classics. Our goal is to make every visit to our site a delightful discovery.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-200">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Story</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            BookStore started as a small local shop in 2023, founded by a group of passionate readers who believed in the power of books to shape minds and inspire change. What began as a local store quickly grew into an online platform, allowing us to reach book lovers from all over the world. Today, we continue to stay true to our roots by offering only the best selection of books and outstanding customer service.
          </p>
        </div>
      </section>

    

      {/* Contact Us Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Have any questions or feedback? We’d love to hear from you! Reach out to us via the contact form below, or email us at support@bookstore.com.
          </p>
          <Link href="/contact" className="bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
