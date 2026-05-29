"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [papers, setPapers] = useState<any[]>([]);
  const router = useRouter();
  const [editingPaper, setEditingPaper] =
  useState<any>(null);
  useEffect(() => {
    const auth =
  localStorage.getItem("admin-auth");

    if (!auth) {
  router.push("/admin/login");
  return;
}
    fetchPapers();
  }, [router]);

  const fetchPapers = async () => {
    const { data, error } = await supabase
      .from("papers")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.log(error);
      return;
    }

    setPapers(data || []);
  };

  const approvePaper = async (id: string) => {
    const { error } = await supabase
      .from("papers")
      .update({
        status: "approved",
      })
      .eq("id", id);

    if (error) {
      console.log(error);
      alert("Approve Failed");
      return;
    }

    fetchPapers();
  };

  const rejectPaper = async (id: string) => {
    const { error } = await supabase
      .from("papers")
      .update({
        status: "rejected",
      })
      .eq("id", id);

    if (error) {
      console.log(error);
      alert("Reject Failed");
      return;
    }

    fetchPapers();
  };
  const deletePaper = async (id: string) => {
  const confirmDelete = confirm(
    "Are you sure you want to delete this paper?"
  );

  if (!confirmDelete) return;

  const { error } = await supabase
    .from("papers")
    .delete()
    .eq("id", id);

  if (error) {
    console.log(error);
    alert("Delete Failed");
    return;
  }

  fetchPapers();
};
 const updatePaper = async () => {
  const { error } = await supabase
    .from("papers")
    .update({
      college: editingPaper.college,
      branch: editingPaper.branch,
      semester: editingPaper.semester,
      subject: editingPaper.subject,
      year: editingPaper.year,
      exam_type: editingPaper.exam_type,
    })
    .eq("id", editingPaper.id);

  if (error) {
    console.log(error);
    alert("Update Failed");
    return;
  }

  alert("Paper Updated Successfully");

  setEditingPaper(null);

  fetchPapers();
};

  const pendingCount = papers.filter(
    (p) => p.status === "pending"
  ).length;

  const approvedCount = papers.filter(
    (p) => p.status === "approved"
  ).length;

  const rejectedCount = papers.filter(
    (p) => p.status === "rejected"
  ).length;

  return (
    <main className="min-h-screen p-8">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-5xl font-bold text-cyan-400">
            Admin Dashboard
        </h1>

        <button
            onClick={() => {
            localStorage.removeItem("admin-auth");
            router.push("/admin/login");
            }}
            className="
            bg-red-500
            hover:bg-red-600
            px-5
            py-2
            rounded-xl
            font-bold
            text-white
            "
        >
            Logout
        </button>
        </div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <div className="glass p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Total Papers
          </h2>

          <p className="text-4xl font-bold mt-2">
            {papers.length}
          </p>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Pending
          </h2>

          <p className="text-4xl font-bold mt-2 text-yellow-400">
            {pendingCount}
          </p>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Approved
          </h2>

          <p className="text-4xl font-bold mt-2 text-green-400">
            {approvedCount}
          </p>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Rejected
          </h2>

          <p className="text-4xl font-bold mt-2 text-red-400">
            {rejectedCount}
          </p>
        </div>
      </div>

      <div className="glass p-6 rounded-3xl">
        <h2 className="text-2xl font-bold mb-6">
          Pending Uploads
        </h2>

        {papers
          .filter(
            (paper) =>
              paper.status === "pending"
          )
          .map((paper) => (
            <div
              key={paper.id}
              className="
                border
                border-white/10
                rounded-2xl
                p-4
                mb-4
              "
            >
              <h3 className="text-xl font-semibold">
                {paper.subject}
              </h3>

              <p className="text-gray-400 mt-2">
                {paper.college}
              </p>

              <p className="text-gray-400">
                {paper.branch} • Sem {paper.semester}
              </p>

              <p className="text-gray-400">
                {paper.exam_type}
              </p>

              <p className="text-gray-400">
                {paper.year}
              </p>

              <div className="flex flex-wrap gap-3 mt-4">
                <button
                  onClick={() =>
                    approvePaper(paper.id)
                  }
                  className="
                    bg-green-500
                    hover:bg-green-600
                    px-4
                    py-2
                    rounded-xl
                    font-bold
                  "
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    rejectPaper(paper.id)

                  }
                  className="
                    bg-red-500
                    hover:bg-red-600
                    px-4
                    py-2
                    rounded-xl
                    font-bold
                  "
                >
                  Reject
                </button>
                <button
                    onClick={() =>
                        deletePaper(paper.id)
                    }
                    className="
                        bg-red-700
                        hover:bg-red-800
                        px-4
                        py-2
                        rounded-xl
                        font-bold
                        "
                        >
                        Delete
                    </button>
                    <button
                        onClick={() =>
                            setEditingPaper(paper)
                        }
                        className="
                            bg-cyan-500
                            hover:bg-cyan-600
                            px-4
                            py-2
                            rounded-xl
                            font-bold
                        "
                        >
                        Edit
                    </button>
              </div>
            </div>
          ))}

        {pendingCount === 0 && (
          <p className="text-gray-400">
            No pending uploads.
          </p>
        )}
      </div>
      {editingPaper && (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
    <div className="glass p-6 rounded-3xl w-full max-w-lg">

      <h2 className="text-2xl font-bold mb-6">
        Edit Paper
      </h2>

      <input
        value={editingPaper.subject}
        onChange={(e) =>
          setEditingPaper({
            ...editingPaper,
            subject: e.target.value,
          })
        }
        className="w-full p-3 mb-3 rounded-xl bg-white/10"
      />

      <input
        value={editingPaper.college}
        onChange={(e) =>
          setEditingPaper({
            ...editingPaper,
            college: e.target.value,
          })
        }
        className="w-full p-3 mb-3 rounded-xl bg-white/10"
      />

      <input
        value={editingPaper.branch}
        onChange={(e) =>
          setEditingPaper({
            ...editingPaper,
            branch: e.target.value,
          })
        }
        className="w-full p-3 mb-3 rounded-xl bg-white/10"
      />

      <input
        value={editingPaper.semester}
        onChange={(e) =>
          setEditingPaper({
            ...editingPaper,
            semester: Number(e.target.value),
          })
        }
        className="w-full p-3 mb-3 rounded-xl bg-white/10"
      />

      <input
        value={editingPaper.year}
        onChange={(e) =>
          setEditingPaper({
            ...editingPaper,
            year: Number(e.target.value),
          })
        }
        className="w-full p-3 mb-3 rounded-xl bg-white/10"
      />

      <input
        value={editingPaper.exam_type}
        onChange={(e) =>
          setEditingPaper({
            ...editingPaper,
            exam_type: e.target.value,
          })
        }
        className="w-full p-3 mb-3 rounded-xl bg-white/10"
      />

      <div className="flex gap-3 mt-4">
        <button
          onClick={updatePaper}
          className="
            bg-green-500
            px-4
            py-2
            rounded-xl
            font-bold
          "
        >
          Save
        </button>

        <button
          onClick={() =>
            setEditingPaper(null)
          }
          className="
            bg-red-500
            px-4
            py-2
            rounded-xl
            font-bold
          "
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}
    </main>
  );
}

