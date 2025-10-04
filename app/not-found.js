'use client';
import Link from 'next/link';
import { FaHome, FaArrowLeft } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-lg mx-auto text-center px-4">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-navy-600">
            404
          </h1>
        </div>
        
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Page Not Found
        </h2>
        
        <p className="text-slate-600 mb-8">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-navy-600 text-white rounded-lg font-semibold hover:bg-navy-700 hover:shadow-xl transition-all duration-300"
          >
            <FaHome className="mr-2" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-6 py-3 bg-white border-2 border-navy-600 text-navy-600 rounded-lg font-semibold hover:bg-navy-50 transition-all duration-300"
          >
            <FaArrowLeft className="mr-2" />
            Go Back
          </button>
        </div>
        
        <div className="mt-12 p-6 bg-white rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">
            Looking for something specific?
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Link href="/about" className="text-navy-600 hover:text-emerald-600 transition-colors">
              About Us
            </Link>
            <Link href="/services" className="text-navy-600 hover:text-emerald-600 transition-colors">
              Our Services
            </Link>
            <Link href="/technologies" className="text-navy-600 hover:text-emerald-600 transition-colors">
              Technologies
            </Link>
            <Link href="/contact" className="text-navy-600 hover:text-emerald-600 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}