'use client'; 
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/Context'; 
import Link from 'next/link';

const LoginPage = () => {
    
  const router = useRouter();
  const { axiosInstance, setUser } = useTheme(); 

  const [formData, setFormData] = useState({
    email: '',
    pass: '',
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

    setLoading(true); 
    setError(null); 

    try {
      const response = await axiosInstance.get('/users', {
        params: formData,
      });
      // Cookies.set('user', response.data.email, { expires: 7 });
      localStorage.setItem('user', response.data.email);
      setUser(response.data.email)
      console.log('User logged in:', response.data);
      router.push('/'); 
    } catch (err) {
      console.error('Error logging in:', err);
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);  // Set loading to false once request is completed
    }
  };

  return (
    <div className="container mx-auto py-20">
      <h1 className="text-3xl font-semibold text-center mb-6">Login</h1>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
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
          <label  className="block text-lg font-medium">Password</label>
          <input
            type="password"
            id="pass"
            name="pass"
            value={formData.pass}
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
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </form>

      {/* Don't have an account */}
      <div className="mt-6 text-center">
        <p>Don't have an account? <Link href="/register" className="text-blue-500">Register here</Link></p>
      </div>
    </div>
  );
};

export default LoginPage;
