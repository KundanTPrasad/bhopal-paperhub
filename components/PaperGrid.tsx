"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import ImageViewer from "./ImageViewer";

export default function PaperGrid({
  filters,
}: {
  filters: any;
}) {
  const [papers, setPapers] = useState<any[]>([]);
  const [selectedPaper, setSelectedPaper] = useState<any>(null);

  useEffect(() => {
    fetchPapers();
  }, [filters]);

  const fetchPapers = async () => {
    let query = supabase
      .from("papers")
      .select("*")
      .eq("status", "approved");

    if (filters.college) {
      query = query.eq("college", filters.college);
    }

    if (filters.branch) {
      query = query.eq("branch", filters.branch);
    }

    if (filters.semester) {
      query = query.eq(
        "semester",
        Number(filters.semester)
      );
    }

    if (filters.subject) {
      query = query.eq("subject", filters.subject);
    }

    if (filters.year) {
      query = query.eq(
        "year",
        Number(filters.year)
      );
    }

    if (filters.examType) {
      query = query.eq(
        "exam_type",
        filters.examType
      );
    }

    const { data, error } = await query.order(
      "year",
      { ascending: false }
    );

    if (error) {
      console.log(error);
      return;
    }

    setPapers(data || []);
  };

  return (
    <>
      <div className="grid md:grid-cols-3 gap-6">
        {papers.map((paper) => (
          <div
            key={paper.id}
            className="
              glass
              rounded-2xl
              overflow-hidden
              hover:scale-105
              transition-all
              duration-300
            "
          >
            <img
              src={paper.thumbnail_url}
              alt={paper.subject}
              className="
                w-full
                h-48
                object-cover
                cursor-pointer
              "
              onClick={() => setSelectedPaper(paper)}
            />

            <div className="p-4">
              <h3 className="font-bold text-xl">
                {paper.subject}
              </h3>

              <p className="mt-2">
                {paper.branch} • Sem {paper.semester}
              </p>

              <p>{paper.exam_type}</p>

              <p>{paper.year}</p>

              <div className="mt-4">
                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    bg-cyan-500/20
                    text-cyan-300
                    text-sm
                  "
                >
                  {paper.file_type}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPaper && (
    <ImageViewer
        fileUrl={selectedPaper.file_url}
        fileType={selectedPaper.file_type}
        title={selectedPaper.subject}
        onClose={() => setSelectedPaper(null)}
        />
      )}
    </>
  );
}
