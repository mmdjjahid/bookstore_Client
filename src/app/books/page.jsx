"use client";
import BookCard from "@/components/BookCard";
import { useTheme } from "@/Context";
import { useState, useEffect } from "react";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");  // State to track the search query
  const { axiosInstance } = useTheme();

  // Fetch books on component mount
  useEffect(() => {
    axiosInstance.get('/books')
      .then(res => {
        setBooks(res.data);
      })
      .catch(err => {
        console.error("Error fetching books:", err);
      });
  }, [axiosInstance]);  

  // Handle the search input change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);  // Update the search query state
  };

  // Filter books based on the search query
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    book.author?.toLowerCase().includes(searchQuery.toLowerCase())  // You can also search by author if it's available
  );

  return (
    <div className="w-11/12 mx-auto">
      {/* Search Input */}
      <div className="my-8">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search for books by title or author"
          className="w-full p-3 border border-gray-300 rounded-md"
        />
      </div>

      {/* Book Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBooks.length === 0 ? (
          <p>No books found</p>
        ) : (
          filteredBooks.map((book, index) => (
            <BookCard
              key={index}
              title={book.title}
              _id={book._id}
              image={book.image}
              shortDescription={book.shortDescription}
              price={book.price}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BookList;
