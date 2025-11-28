// src/components/FeaturedBooks.jsx
const FeaturedBooks = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">Featured Books</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <img src="https://pbs.com.bd/_next/image?url=https%3A%2F%2Ffs.pbs.com.bd%2FDIR%2FCom%2FPBS%2FProduct%2FImageDetails%2F1816310.jpg&w=256&q=75" alt="Book Cover" className="w-full h-48 object-cover rounded-md mb-4" />
            <h3 className="text-xl font-semibold">Harry Potter and the Order of the Phonix</h3>
            <p className="text-gray-600">The Harry Potter series written by J K Rowling is famous worldwide, and features the titular character, Harry Potter in a world filled with magic.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <img src="https://pbs.com.bd/_next/image?url=https%3A%2F%2Ffs.pbs.com.bd%2FDIR%2FCom%2FPBS%2FProduct%2FImageDetails%2F1816518.jpg&w=256&q=75" alt="Book Cover" className="w-full h-48 object-cover rounded-md mb-4" />
            <h3 className="text-xl font-semibold">Bombay, Bombay</h3>
            <p className="text-gray-600">Feluda returned to the big screen after 24 years. A special film edition of 'Bombayer Bombette' was released to commemorate this special occasion.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <img src="https://pbs.com.bd/_next/image?url=https%3A%2F%2Ffs.pbs.com.bd%2FDIR%2FCom%2FPBS%2FProduct%2FImageDetails%2F1821227.jpg&w=256&q=75" alt="Book Cover" className="w-full h-48 object-cover rounded-md mb-4" />
            <h3 className="text-xl font-semibold">Harry Potter and the Philosophers Stone</h3>
            <p className="text-gray-600">A specially designed Kindle in Motion edition of Harry Potter and the Sorcerer’s Stone as illustrated by Jim Kay.
</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;
