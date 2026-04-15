import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Link, useNavigate } from 'react-router-dom';
export function Register() {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration and redirect to login
    navigate('/login');
  };
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 py-12">
        <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-100 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-roboto font-bold text-dark mb-2">
              Create an Account
            </h1>
            <p className="text-gray-500 font-inter text-sm">
              Join BidHub to start bidding and selling
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-dark font-inter mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all"
                placeholder="John Doe" />
              
            </div>

            <div>
              <label className="block text-sm font-medium text-dark font-inter mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all"
                placeholder="john@example.com" />
              
            </div>

            <div>
              <label className="block text-sm font-medium text-dark font-inter mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all"
                placeholder="Create a password" />
              
            </div>

            <div>
              <label className="block text-sm font-medium text-dark font-inter mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                required
                className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all"
                placeholder="Confirm your password" />
              
            </div>

            <div className="flex items-start mt-2">
              <input
                type="checkbox"
                required
                id="terms"
                className="mt-1 rounded border-gray-300 text-primary focus:ring-primary" />
              
              <label
                htmlFor="terms"
                className="ml-2 text-sm text-gray-600 font-inter">
                
                I agree to the{' '}
                <a href="#" className="text-primary hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-primary hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded font-inter font-medium hover:bg-blue-700 transition-colors mt-4">
              
              Create Account
            </button>
          </form>

          <div className="mt-8 text-center font-inter text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-primary font-medium hover:underline">
              
              Log in here
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>);

}