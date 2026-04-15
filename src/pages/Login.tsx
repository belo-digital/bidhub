import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Link, useNavigate } from 'react-router-dom';
export function Login() {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect to home
    navigate('/');
  };
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-100 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-roboto font-bold text-dark mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-500 font-inter text-sm">
              Sign in to your BidHub account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-dark font-inter mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all"
                placeholder="Enter your email" />
              
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-dark font-inter">
                  Password
                </label>
                <a
                  href="#"
                  className="text-sm text-primary hover:underline font-inter">
                  
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                required
                className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all"
                placeholder="Enter your password" />
              
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded font-inter font-medium hover:bg-blue-700 transition-colors mt-2">
              
              Log In
            </button>
          </form>

          <div className="mt-8 text-center font-inter text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-primary font-medium hover:underline">
              
              Register here
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>);

}