"use client";

import {
  TransformWrapper,
  TransformComponent,
} from "react-zoom-pan-pinch";

import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Download,
  X,
} from "lucide-react";

import { useState, useEffect } from "react";

interface Props {
  fileUrl: string;
  fileType: string;
  title: string;
  onClose: () => void;
}

export default function ImageViewer({
  fileUrl,
  fileType,
  title,
  onClose,
}: Props) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        bg-black/95
        flex
        items-center
        justify-center
      "
      onClick={onClose}
    >
      <div
        className="w-full h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="
            absolute
            top-5
            left-1/2
            -translate-x-1/2
            z-50
            px-6
            py-3
            rounded-2xl
            bg-black/50
            backdrop-blur-xl
            border
            border-white/10
            text-white
            font-semibold
          "
        >
          {title}
        </div>

        {fileType === "pdf" ? (
          <>
            <iframe
              src={fileUrl}
              className="
                w-full
                h-full
                bg-white
              "
            />

            <div
              className="
                absolute
                bottom-6
                left-1/2
                -translate-x-1/2
                flex
                gap-4
                p-3
                rounded-2xl
                bg-black/40
                backdrop-blur-xl
                border
                border-white/10
                z-50
              "
            >
              <a
                href={fileUrl}
                download
                className="
                  p-3
                  rounded-xl
                  bg-white/10
                  hover:bg-cyan-500/20
                  transition-all
                "
              >
                <Download size={20} />
              </a>

              <button
                onClick={onClose}
                className="
                  p-3
                  rounded-xl
                  bg-red-500
                  hover:bg-red-600
                  transition-all
                "
              >
                <X size={20} />
              </button>
            </div>
          </>
        ) : (
          <TransformWrapper
            initialScale={1}
            minScale={0.5}
            maxScale={8}
            centerOnInit
            doubleClick={{
                disabled: true,
            }}
          >
            {({
              zoomIn,
              zoomOut,
              resetTransform,
            }) => (
              <>
                <TransformComponent
                  wrapperClass="!w-full !h-full"
                >
                <img
                    src={fileUrl}
                    alt={title}
                    draggable={false}
                    style={{
                        transform: `rotate(${rotation}deg)`,
                    }}
                    className="
                        max-w-full
                        max-h-[85vh]
                        object-contain
                        select-none
                    "
                />
                </TransformComponent>

                <div
                  className="
                    absolute
                    bottom-6
                    left-1/2
                    -translate-x-1/2
                    flex
                    gap-4
                    p-3
                    rounded-2xl
                    bg-black/40
                    backdrop-blur-xl
                    border
                    border-white/10
                    z-50
                  "
                >
                  <button
                    onClick={() => zoomIn()}
                    className="p-3 rounded-xl bg-white/10"
                  >
                    <ZoomIn size={20} />
                  </button>

                  <button
                    onClick={() => zoomOut()}
                    className="p-3 rounded-xl bg-white/10"
                  >
                    <ZoomOut size={20} />
                  </button>

                  <button
                    onClick={() =>
                      setRotation((r) => r - 90)
                    }
                    className="p-3 rounded-xl bg-white/10"
                  >
                    <RotateCcw size={20} />
                  </button>

                  <button
                    onClick={() =>
                      setRotation((r) => r + 90)
                    }
                    className="p-3 rounded-xl bg-white/10"
                  >
                    <RotateCw size={20} />
                  </button>

                  <button
                    onClick={() =>
                      resetTransform()
                    }
                    className="
                      px-4
                      rounded-xl
                      bg-white/10
                    "
                  >
                    Reset
                  </button>

                  <a
                    href={fileUrl}
                    download
                    className="
                      p-3
                      rounded-xl
                      bg-white/10
                    "
                  >
                    <Download size={20} />
                  </a>

                  <button
                    onClick={onClose}
                    className="
                      p-3
                      rounded-xl
                      bg-red-500
                    "
                  >
                    <X size={20} />
                  </button>
                </div>
              </>
            )}
          </TransformWrapper>
        )}
      </div>
    </div>
  );
}
