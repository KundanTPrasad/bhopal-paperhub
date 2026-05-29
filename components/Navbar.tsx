import { FaHome, FaBook, FaUpload, FaInfoCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="w-full glass border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl glass glow flex items-center justify-center">
            <span className="text-cyan-300 font-bold text-xl">
              BPH
            </span>
          </div>

          <h1 className="text-3xl font-bold">
            Bhopal{" "}
            <span className="text-cyan-400">
              PaperHub
            </span>
          </h1>
        </div>

        {/* Menu */}
        <div className="hidden md:flex gap-8 text-lg">
          <a href="#" className="flex items-center gap-2 hover:text-cyan-400 transition">
            <FaHome />
            Home
          </a>

          <a href="#" className="flex items-center gap-2 hover:text-cyan-400 transition">
            <FaBook />
            Papers
          </a>

          <a href="/upload" className="flex items-center gap-2 hover:text-cyan-400 transition">
            <FaUpload />
            Upload
          </a>

          <a href="#" className="flex items-center gap-2 hover:text-cyan-400 transition">
            <FaInfoCircle />
            About
          </a>
        </div>
      </div>
    </nav>
  );
}
