import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-[#0b0f1a]/80 backdrop-blur border-b border-white/10 sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-lg font-semibold text-white">
        Shivanshi Singh
      </h1>

      {/* Links */}
      <div className="flex gap-6 text-sm text-gray-300">
        <Link to="/" className="hover:text-white transition">Home</Link>
        <Link to="/about" className="hover:text-white transition">About</Link>
        <Link to="/skills" className="hover:text-white transition">Skills</Link>
        <Link to="/projects" className="hover:text-white transition">Projects</Link>
        <Link to="/experience" className="hover:text-white transition">Experience</Link>
        <Link to="/contact" className="hover:text-white transition">Contact</Link>
      </div>
    </nav>
  );
}