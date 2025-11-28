"use client";
import { useTheme } from "@/Context";
import { useState } from "react";
import Swal from "sweetalert2";

const AddBookPage = () => {
  const { axiosInstance } = useTheme();
  const [bookData, setBookData] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can process the form data (e.g., save to a database, show confirmation)
    
    console.log(bookData); // Log the book data for demonstration
    setBookData({
      title: "",
      shortDescription: "",
      fullDescription: "",
      price: "",
      image: "",
    });
    axiosInstance.post("book", bookData).then((res) => {
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your work has been saved",
        showConfirmButton: false,
        timer: 1500,
      });
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-20">
      <h1 className="text-3xl font-semibold text-center mb-6">
        Add a New Book
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-lg font-medium">
            Book Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={bookData.title}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label
            htmlFor="shortDescription"
            className="block text-lg font-medium"
          >
            Short Description
          </label>
          <input
            type="text"
            id="shortDescription"
            name="shortDescription"
            value={bookData.shortDescription}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label
            htmlFor="fullDescription"
            className="block text-lg font-medium"
          >
            Full Description
          </label>
          <textarea
            id="fullDescription"
            name="fullDescription"
            value={bookData.fullDescription}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          ></textarea>
        </div>

        <div>
          <label htmlFor="price" className="block text-lg font-medium">
            Price ($)
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={bookData.price}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label htmlFor="image" className="block text-lg font-medium">
            Book Image URL
          </label>
          <input
            type="text"
            id="image"
            name="image"
            value={bookData.image}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors"
        >
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBookPage;
