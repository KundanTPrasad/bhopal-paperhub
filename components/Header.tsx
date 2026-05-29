export default function Header() {
  return (
    <header className="text-center py-16">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl glass glow mb-6">
        <span className="text-3xl font-bold text-cyan-300">
          BPH
        </span>
      </div>

      <h1 className="text-5xl md:text-6xl font-bold">
        Bhopal PaperHub
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        Your Gateway to Previous Year Papers
      </p>
    </header>
  );
}
