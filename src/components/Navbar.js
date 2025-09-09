import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-500">
          Better Mortgage
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <Link
            href="/"
            className="px-3 py-2 rounded-md text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-3 py-2 rounded-md text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            About
          </Link>
          <Link
            href="/calculator"
            className="px-3 py-2 rounded-md text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            Calculator
          </Link>
          <Link
            href="/start"
            className="px-3 py-2 rounded-md text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
          >
            Start
          </Link>
        </div>
      </div>
    </nav>
  );
}
