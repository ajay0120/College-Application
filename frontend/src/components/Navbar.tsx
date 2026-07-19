import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight text-blue-600">
          BVRIT InterviewHub
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-gray-700 transition-colors hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/interviews"
            className="text-gray-700 transition-colors hover:text-blue-600"
          >
            Interview Experiences
          </Link>

          <a
            href="#about"
            className="text-gray-700 transition-colors hover:text-blue-600"
          >
            About
          </a>
        </div>

        {/* Login Button */}
        <Link
          to="/login"
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;