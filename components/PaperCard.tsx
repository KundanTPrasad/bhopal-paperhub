"use client";

import { useState } from "react";
import Image from "next/image";
import { Paper } from "@/types/Paper";
import ImageViewer from "./ImageViewer";

interface Props {
paper: Paper;
}

export default function PaperCard({ paper }: Props) {
const [open, setOpen] = useState(false);

return (
<>
<div
onClick={() => setOpen(true)}
className="
glass
rounded-2xl
overflow-hidden
hover:scale-105
hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]
transition-all
duration-300
cursor-pointer
"
>
{/* Thumbnail */} <div className="relative h-80 w-full"> <Image
         src={paper.thumbnail}
         alt={paper.subject}
         fill
         className="object-cover"
       /> </div>

```
    {/* Details */}
    <div className="p-4">
      <h3 className="font-bold text-2xl text-white">
        {paper.subject}
      </h3>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
          {paper.college}
        </span>

        <span className="px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
          {paper.branch}
        </span>

        <span className="px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
          Sem {paper.semester}
        </span>

        <span className="px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
          {paper.year}
        </span>

        <span className="px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
          {paper.examType}
        </span>
      </div>

      <div className="mt-4">
        <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
          {paper.fileType.toUpperCase()}
        </span>
      </div>
    </div>
  </div>

  {open && (
  <ImageViewer
    fileUrl={paper.fileUrl}
    fileType={paper.fileType}
    title={paper.subject}
    onClose={() => setOpen(false)}
  />
)}
</>


);
}
