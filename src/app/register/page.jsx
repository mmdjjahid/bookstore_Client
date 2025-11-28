
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/Context'; 
import Link from 'next/link';
import Swal from 'sweetalert2';

const RegisterPage = () => {
  const router = useRouter();
  const { axiosInstance } = useTheme(); 

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);  
    setError(null);  

    try {
      const response = await axiosInstance.post('/users', formData);
      Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Register success",
  showConfirmButton: false,
  timer: 1500
});
      console.log('User registered:', response.data);
      router.push('/login'); 
    } catch (err) {
      console.error('Error registering user:', err);
      setError('Failed to register. Please try again.');
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="container mx-auto py-20">
      <h1 className="text-3xl font-semibold text-center mb-6">Register</h1>


      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-lg font-medium">Full Name</label>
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

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-lg font-medium">Email Address</label>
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

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-lg font-medium">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="block text-lg font-medium">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="w-full p-3 mt-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 px-8 rounded-full text-lg font-semibold transition-colors"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </div>
      </form>

      {/* Already have an account */}
      <div className="mt-6 text-center">
        <p>Already have an account? <Link href="/login" className="text-blue-500">Login here</Link></p>
      </div>
    </div>
  );
};

export default RegisterPage;
