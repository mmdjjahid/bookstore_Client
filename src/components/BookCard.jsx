import Link from "next/link";

// src/components/BookCard.jsx
const BookCard = ({ _id, title, author, image, shortDescription, price }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between">
      <div>
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover rounded-md mb-4"
        />
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-700 mb-4">{shortDescription}</p>
        <p className="text-lg font-bold text-gray-900 mb-4">Price: {price}</p>
      </div>

      <Link href={`/books/${_id}`} className="bg-yellow-500 hover:bg-yellow-600 text-black py-2 px-6 rounded-full text-lg font-semibold transition-colors w-full">
        Show Details
      </Link>
    </div>
  );
};

export default BookCard;
