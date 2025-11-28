
'use client'; 

import { useState, useEffect } from 'react';
import { useTheme } from '@/Context'; //
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const BookManagePage = () => {
  const { axiosInstance } = useTheme();
  const router = useRouter();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all books when the component mounts
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axiosInstance.get('/books');
        setBooks(response.data); // Set the books state with the data
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false); // Set loading to false once data is fetched
      }
    };

    fetchBooks(); // Call the fetch function
  }, [axiosInstance]); // Empty dependency array to run this effect once when the component mounts

  // Function to delete a book
  const deleteBook = async (bookId) => {
    try {
      const response = await axiosInstance.delete(`/book/${bookId}`);
      console.log('Book deleted:', response.data);
      setBooks(books.filter(book => book._id !== bookId));
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  };

  // If loading, show a loading message
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto py-20">
      <h1 className="text-3xl font-semibold mb-6 text-center">Manage Books</h1>
      
      {/* Book Table */}
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 p-4 text-left">Title</th>
            <th className="border border-gray-300 p-4 text-left">Price</th>
            <th className="border border-gray-300 p-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id}>
              <td className="border border-gray-300 p-4">{book.title}</td>              
              <td className="border border-gray-300 p-4">${book.price}</td>
              <td className="border border-gray-300 p-4">
                {/* View Book */}
                <Link 
                href={`/books/${book._id}`}
                   
                  className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-full text-sm mr-2"
                >
                  View
                </Link>
                {/* Edit Book */}
                <Link 
                  href={`/book/edit/${book._id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black py-2 px-4 rounded-full text-sm mr-2"
                >
                  Edit
                </Link>
                {/* Delete Book */}
                <button
                  onClick={() => deleteBook(book._id)}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-full text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add New Book Button */}
      <div className="mt-8 text-center">
        <Link
        href={'/book/add'}
        
          className="bg-green-500 hover:bg-green-600 text-white py-3 px-8 rounded-full text-lg font-semibold transition-colors"
        >
          Add New Book
        </Link>
      </div>
    </div>
  );
};

export default BookManagePage;
