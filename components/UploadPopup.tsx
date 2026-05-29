"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function UploadPopup() {
  const [open, setOpen] = useState(false);

  const closePopup = () => {
    localStorage.setItem(
      "uploadPopupSeen",
      Date.now().toString()
    );

    setOpen(false);
  };

  useEffect(() => {
    const lastSeen = localStorage.getItem(
      "uploadPopupSeen"
    );

    const sevenDays =
      7 * 24 * 60 * 60 * 1000;

    if (
      !lastSeen ||
      Date.now() - Number(lastSeen) >
        sevenDays
    ) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div
        className="
          glass
          glow
          relative
          max-w-2xl
          w-full
          rounded-3xl
          px-6 md:px-12
          py-8 md:py-14
          border
          border-cyan-400/20
        "
      >
        <button
          onClick={closePopup}
          className="
            absolute
            top-4
            right-4
            text-xl
            text-gray-400
            hover:text-white
          "
        >
          ✕
        </button>

        <div className="text-center">
          <div className="text-5xl md:text-7xl mb-6">
            📚
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
            Help Future Students
          </h2>

          <p
            className="
              text-gray-300
              mt-6
              text-lg md:text-xl
              leading-8
              max-w-xl
              mx-auto
            "
          >
            Just completed your exam?
            Upload your question paper and help future
            students prepare smarter and perform better.
          </p>

          <Link href="/upload">
            <button
              onClick={closePopup}
              className="
                mt-10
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
          </Link>

          <button
            onClick={closePopup}
            className="
              mt-4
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
