"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function UploadPage() {
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [year, setYear] = useState("");
  const [subject, setSubject] = useState("");
  const [examType, setExamType] = useState("Mid Sem 1");

  const [file, setFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);

  const uploadPaper = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    if (
      file.type === "application/pdf" &&
      !thumbnail
    ) {
      alert(
        "Please upload a thumbnail image for the PDF"
      );
      return;
    }

    const extension =
      file.name.split(".").pop();

    const fileName =
      `${Date.now()}.${extension}`;

    const { error: uploadError } =
      await supabase.storage
        .from("papers")
        .upload(fileName, file);

    if (uploadError) {
      console.log(uploadError);
      alert("File Upload Failed");
      return;
    }

    const { data } =
      supabase.storage
        .from("papers")
        .getPublicUrl(fileName);

    const fileUrl = data.publicUrl;

    let thumbnailUrl = fileUrl;

    if (
      file.type === "application/pdf" &&
      thumbnail
    ) {
      const thumbExtension =
        thumbnail.name.split(".").pop();

      const thumbName =
        `thumb-${Date.now()}.${thumbExtension}`;

      const { error: thumbError } =
        await supabase.storage
          .from("papers")
          .upload(thumbName, thumbnail);

      if (thumbError) {
        console.log(thumbError);
        alert("Thumbnail Upload Failed");
        return;
      }

      const { data: thumbData } =
        supabase.storage
          .from("papers")
          .getPublicUrl(thumbName);

      thumbnailUrl =
        thumbData.publicUrl;
    }

    const fileType =
      file.type === "application/pdf"
        ? "pdf"
        : "image";

    const { error: dbError } =
      await supabase
        .from("papers")
        .insert([
          {
            college,
            branch,
            semester: Number(
              semester
            ),
            subject,
            year: Number(year),
            exam_type: examType,
            file_url: fileUrl,
            thumbnail_url:
              thumbnailUrl,
            file_type: fileType,
            status: "pending",
          },
        ]);

    if (dbError) {
      console.log(dbError);
      alert(
        "Database Insert Failed"
      );
      return;
    }

    alert(
      "Paper Uploaded Successfully"
    );

    setCollege("");
    setBranch("");
    setSemester("");
    setYear("");
    setSubject("");
    setExamType("Mid Sem 1");

    setFile(null);
    setThumbnail(null);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="glass p-8 rounded-3xl w-full max-w-3xl">
        <h1 className="text-4xl font-bold text-cyan-400 mb-8">
          Upload Question Paper
        </h1>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="College"
            value={college}
            onChange={(e) =>
              setCollege(
                e.target.value
              )
            }
            className="p-3 rounded-xl bg-white/10 border border-white/10"
          />

          <input
            type="text"
            placeholder="Branch"
            value={branch}
            onChange={(e) =>
              setBranch(
                e.target.value
              )
            }
            className="p-3 rounded-xl bg-white/10 border border-white/10"
          />

          <input
            type="number"
            placeholder="Semester"
            value={semester}
            onChange={(e) =>
              setSemester(
                e.target.value
              )
            }
            className="p-3 rounded-xl bg-white/10 border border-white/10"
          />

          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(e) =>
              setYear(
                e.target.value
              )
            }
            className="p-3 rounded-xl bg-white/10 border border-white/10"
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) =>
              setSubject(
                e.target.value
              )
            }
            className="p-3 rounded-xl bg-white/10 border border-white/10"
          />

          <select
            value={examType}
            onChange={(e) =>
              setExamType(
                e.target.value
              )
            }
            className="p-3 rounded-xl bg-white/10 border border-white/10"
          >
            <option>
              Mid Sem 1
            </option>
            <option>
              Mid Sem 2
            </option>
            <option>
              End Sem
            </option>
          </select>
        </div>

        <div className="mt-6">
          <label className="block mb-2 text-gray-300">
            Upload Paper
          </label>

          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(e) =>
              setFile(
                e.target.files?.[0] ||
                  null
              )
            }
            className="w-full p-3 rounded-xl bg-white/10 border border-white/10"
          />
        </div>

        {file?.type ===
          "application/pdf" && (
          <div className="mt-6">
            <label className="block mb-2 text-gray-300">
              Upload Thumbnail
              Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setThumbnail(
                  e.target
                    .files?.[0] ||
                    null
                )
              }
              className="w-full p-3 rounded-xl bg-white/10 border border-white/10"
            />
          </div>
        )}

        <button
          onClick={uploadPaper}
          className="
            mt-8
            w-full
            bg-cyan-500
            hover:bg-cyan-400
            text-black
            font-bold
            py-3
            rounded-xl
          "
        >
          Upload Paper
        </button>
      </div>
    </main>
  );
}

