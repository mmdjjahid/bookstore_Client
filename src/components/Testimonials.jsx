// src/components/Testimonials.jsx
const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">What Our Customers Say</h2>
        <div className="space-y-8 grid gri md:grid-cols-3 md:gap-5 h-full">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-xl italic">"This bookstore has everything I need! The selection is incredible!"</p>
            <h4 className="text-lg font-semibold mt-4">Jane Doe</h4>
            <p className="text-gray-500">Verified Buyer</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-xl italic">"Fantastic customer service and amazing collection of books!"</p>
            <h4 className="text-lg font-semibold mt-4">John Smith</h4>
            <p className="text-gray-500">Verified Buyer</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-xl italic">"A wonderful experience. I’ll be back for sure!"</p>
            <h4 className="text-lg font-semibold mt-4">Sarah Lee</h4>
            <p className="text-gray-500">Verified Buyer</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
