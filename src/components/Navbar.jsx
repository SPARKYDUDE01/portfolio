import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-white bg-white/10 px-3 py-1 rounded-lg"
      : "text-gray-400 hover:text-white";

  return (
    <nav className="flex justify-between px-12 py-6">
      <h1 className="font-semibold">Shivanshi Singh</h1>

      <div className="space-x-6 text-sm">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/skills" className={linkClass}>Skills</NavLink>
        <NavLink to="/projects" className={linkClass}>Projects</NavLink>
        <NavLink to="/experience" className={linkClass}>Experience</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </div>
    </nav>
  );
}