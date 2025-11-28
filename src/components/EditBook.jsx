'use client';  
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from '@/Context'; 

const EditBookPage = ({ books_id }) => {
    console.log(books_id)
  const router = useRouter();
  const { axiosInstance } = useTheme(); 

  const [book, setBook] = useState({
    title: '',
    author: '',
    shortDescription: '',
    fullDescription: '',
    price: '',
    image: '',
  });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook((prevBook) => ({
      ...prevBook,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.patch(`/book_edit`, book);
      console.log('Book updated:', response.data);

      router.push(`/books/${books_id}`);
    } catch (error) {
      console.error('Error updating book:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto py-20">
      <h1 className="text-3xl font-semibold text-center mb-6">Edit Book</h1>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
        {/* Book Title */}
        <div>
          <label htmlFor="title" className="block text-lg font-medium">Book Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={book.title}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>


        {/* Short Description */}
        <div>
          <label htmlFor="shortDescription" className="block text-lg font-medium">Short Description</label>
          <input
            type="text"
            id="shortDescription"
            name="shortDescription"
            value={book.shortDescription}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Full Description */}
        <div>
          <label htmlFor="fullDescription" className="block text-lg font-medium">Full Description</label>
          <textarea
            id="fullDescription"
            name="fullDescription"
            value={book.fullDescription}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          ></textarea>
        </div>

        {/* Price */}
        <div>
          <label htmlFor="price" className="block text-lg font-medium">Price ($)</label>
          <input
            type="number"
            id="price"
            name="price"
            value={book.price}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Book Image */}
        <div>
          <label htmlFor="image" className="block text-lg font-medium">Book Image URL</label>
          <input
            type="text"
            id="image"
            name="image"
            value={book.image}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBookPage;

