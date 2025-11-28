import Link from "next/link";

// src/components/CustomerSupport.jsx
const CustomerSupport = () => {
  return (
    <section className="py-20 bg-gray-800 text-white text-center">
      <div className="container mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Need Help?</h2>
        <p className="text-lg mb-8">Our customer support team is here to help with any questions or issues you may have. Contact us today!</p>
        <Link href="/contact" className="bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors">
          Contact Support
        </Link>
      </div>
    </section>
  );
};

export default CustomerSupport;
