"use client";
import { useTheme } from '@/Context';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

const BookInfo = ({ books_id }) => {
  const router = useRouter();
  const { axiosInstance } = useTheme();
  const [book, setBook] = useState(null);  
  const [loading, setLoading] = useState(true);  

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axiosInstance.get(`/book/${books_id}`);
        setBook(response.data); 
      } catch (error) {
        console.error('Error fetching book:', error);
      } finally {
        setLoading(false);
      }
    };

    if (books_id) {
      fetchBook(); 
    }
  }, [books_id, axiosInstance]);  

  // If loading, display a loading message
  if (loading) {
    return <div>Loading...</div>;
  }

  // If no book data, display an error message
  if (!book) {
    return <div>Book not found</div>;
  }

  // Back button function to navigate to the previous page
  const goBack = () => {
    router.back();
  };

  return (
    <div className="container mx-auto py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Book Image */}
        <div className="flex justify-center">
          <img
            src={book.image}
            alt={book.title}
            className="w-72 h-96 object-cover rounded-md shadow-lg"
          />
        </div>

        {/* Book Details */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4">{book.title}</h1>

          {/* Short Description */}
          <p className="text-lg text-gray-700 mb-6">{book.shortDescription}</p>

          {/* Full Description */}
          <h2 className="text-2xl font-semibold mb-4">Full Description</h2>
          <p className="text-gray-600 mb-6">{book.fullDescription}</p>

          {/* Price */}
          <p className="text-2xl font-bold text-gray-900 mb-6">${book.price}</p> {/* Use optional chaining to avoid errors */}

          {/* Add to Cart Button */}
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors mb-6">
            Add to Cart
          </button>

          {/* Back Button */}
          <button
            onClick={goBack}
            className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-6 rounded-full text-lg font-semibold transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookInfo;
