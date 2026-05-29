"use client";

import { useEffect, useState } from "react";

export default function UploadPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="
      glass
      glow
      relative
      max-w-2xl
      w-[90%]
      rounded-3xl
      px-12 py-14
      border
      border-cyan-400/20
      ">

        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-xl text-gray-400 hover:text-white"
        >
          ✕
        </button>

    <div className="text-center">

        <div className="text-7xl mb-8">
         📚
    </div>

    <h2 className="text-4xl font-bold text-cyan-400">
        Help Future Students
    </h2>

    <p className="text-gray-300 mt-8 text-xl leading-9 max-w-xl mx-auto">
        Just completed your exam?
        Upload your question paper and help future students
        prepare smarter and perform better.
    </p>

    <button
        className="
        mt-12
        w-full
        bg-cyan-500
        hover:bg-cyan-400
        text-black
        font-bold
        py-4
        rounded-2xl
        text-lg
        transition
        "
    >
        Upload Paper
    </button>

    <button
        onClick={() => setOpen(false)}
        className="
        mt-6
        text-gray-400
        hover:text-white
        text-lg
        transition
        "
    >
        Maybe Later
    </button>

    </div>
      </div>
    </div>
  );
}
