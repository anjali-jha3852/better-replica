"use client";
import { FaHome, FaDollarSign, FaPhone } from "react-icons/fa";

export default function StartPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 flex flex-col items-center px-6 py-10">
      {/* Header */}
      <header className="w-full flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold text-green-700">
          Better <span className="font-light text-gray-600">Mortgage</span>
        </h1>
        <button className="p-3 bg-green-100 rounded-full hover:bg-green-200 transition">
          <FaPhone className="text-green-600 text-lg" />
        </button>
      </header>

      {/* Icon & Intro */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="bg-green-600 p-4 rounded-full shadow-lg animate-pulse">
          <FaHome className="text-white text-2xl" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold">
          Hi, I'm <span className="text-green-700">Betsy!</span>
        </h2>
        <p className="mt-2 text-lg font-medium">
          What can I help you with?
        </p>
      </div>

      {/* Options */}
      <div className="space-y-4 w-full max-w-md">
        <button className="w-full flex items-center gap-3 border border-gray-300 rounded-lg px-6 py-4 text-left hover:bg-green-50 transition">
          <FaDollarSign className="text-green-600 text-xl" />
          <span className="text-lg font-medium">Buying a home</span>
        </button>
        <button className="w-full flex items-center gap-3 border border-gray-300 rounded-lg px-6 py-4 text-left hover:bg-green-50 transition">
          <FaHome className="text-green-600 text-xl" />
          <span className="text-lg font-medium">Refinancing my mortgage</span>
        </button>
        <button className="w-full flex items-center gap-3 border border-gray-300 rounded-lg px-6 py-4 text-left hover:bg-green-50 transition">
          <FaDollarSign className="text-green-600 text-xl" />
          <span className="text-lg font-medium">Get cash from my home</span>
        </button>
      </div>

      {/* Stats */}
      <div className="flex justify-around w-full max-w-md mt-10 text-center">
        <div>
          <p className="text-2xl font-bold text-gray-900">$100B</p>
          <p className="text-sm text-gray-500">home loans funded</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">400K</p>
          <p className="text-sm text-gray-500">customers chose Better</p>
        </div>
      </div>

      {/* Unlock Section */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-10 w-full max-w-md">
        <p className="font-medium mb-3">After a few questions, you'll unlock:</p>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-center gap-2">
            ✅ Custom mortgage rates
          </li>
          <li className="flex items-center gap-2">
            💲 Exclusive offers
          </li>
          <li className="flex items-center gap-2">
            📱 A personalized dashboard
          </li>
        </ul>
      </div>
    </main>
  );
}
