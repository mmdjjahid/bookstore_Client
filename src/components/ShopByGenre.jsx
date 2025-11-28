// src/components/ShopByGenre.jsx
const ShopByGenre = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">Shop by Genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-gray-200 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">Fiction</h3>
            <p className="text-gray-600">Explore thrilling fiction books.</p>
          </div>
          <div className="bg-gray-200 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">Non-fiction</h3>
            <p className="text-gray-600">Learn more with non-fiction reads.</p>
          </div>
          <div className="bg-gray-200 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">Sci-Fi</h3>
            <p className="text-gray-600">Dive into amazing Sci-Fi adventures.</p>
          </div>
          <div className="bg-gray-200 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">Mystery</h3>
            <p className="text-gray-600">Solve mysteries with gripping novels.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopByGenre;
