// src/pages/contact.jsx
"use client";
import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can add functionality to send the form data to a server
    alert("Thank you for reaching out!");
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div>
      {/* Contact Information Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Get in Touch</h2>
          <p className="text-xl text-gray-600 mb-8">
            We’d love to hear from you! Whether you have questions, feedback, or need assistance, our team is here to help.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
              <p className="text-gray-600">Feel free to contact us via email or phone.</p>
              <ul className="mt-4 text-gray-600">
                <li>
                  <strong>Email:</strong> <a href="mailto:support@bookstore.com" className="text-blue-500">support@bookstore.com</a>
                </li>
                <li>
                  <strong>Phone:</strong> <a href="tel:+123456789" className="text-blue-500">+1 (234) 567-890</a>
                </li>
                <li>
                  <strong>Address:</strong> Mirpur, Dhaka, Bangladesh
                </li>
              </ul>
            </div>

            {/* Contact Form Section */}
            <div className="bg-white p-6 rounded-lg shadow-md col-span-2">
              <h3 className="text-xl font-semibold mb-4">Send Us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-gray-700">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 mt-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="block text-gray-700">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 mt-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="block text-gray-700">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full p-3 mt-2 border border-gray-300 rounded-md"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Location</h2>
          <div className="relative w-full h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12216.740653945136!2d-74.0060!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQxJzU0LjAiTiA3NMKwMDAnMjIuMiJX!5e0!3m2!1sen!2sus!4v1630626324007!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
              title="Store Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
