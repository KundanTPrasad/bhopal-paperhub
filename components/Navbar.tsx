import {
  FaHome,
  FaBook,
  FaUpload,
  FaInfoCircle,
} from "react-icons/fa";

export default function Navbar() {
  return (
    <>
      {/* Top Navbar */}
      <nav className="w-full glass border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl glass glow flex items-center justify-center">
              <span className="text-cyan-300 font-bold text-lg md:text-xl">
                BPH
              </span>
            </div>

            <h1 className="text-xl md:text-3xl font-bold">
              Bhopal{" "}
              <span className="text-cyan-400">
                PaperHub
              </span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 text-lg">
            <a
              href="/"
              className="flex items-center gap-2 hover:text-cyan-400 transition"
            >
              <FaHome />
              Home
            </a>

            <a
              href="/papers"
              className="flex items-center gap-2 hover:text-cyan-400 transition"
            >
              <FaBook />
              Papers
            </a>

            <a
              href="/upload"
              className="flex items-center gap-2 hover:text-cyan-400 transition"
            >
              <FaUpload />
              Upload
            </a>

            <a
              href="/about"
              className="flex items-center gap-2 hover:text-cyan-400 transition"
            >
              <FaInfoCircle />
              About
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-cyan-500/20 backdrop-blur-lg">
        <div className="grid grid-cols-4 py-3">

          <a
            href="/"
            className="flex flex-col items-center gap-1 hover:text-cyan-400 transition"
          >
            <FaHome size={18} />
            <span className="text-xs">Home</span>
          </a>

          <a
            href="/papers"
            className="flex flex-col items-center gap-1 hover:text-cyan-400 transition"
          >
            <FaBook size={18} />
            <span className="text-xs">Papers</span>
          </a>

          <a
            href="/upload"
            className="flex flex-col items-center gap-1 hover:text-cyan-400 transition"
          >
            <FaUpload size={18} />
            <span className="text-xs">Upload</span>
          </a>

          <a
            href="/about"
            className="flex flex-col items-center gap-1 hover:text-cyan-400 transition"
          >
            <FaInfoCircle size={18} />
            <span className="text-xs">About</span>
          </a>

        </div>
      </div>
    </>
  );
}
