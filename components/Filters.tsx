"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Filters({
  filters,
  setFilters,
}: {
  filters: any;
  setFilters: any;
}) {
  const [colleges, setColleges] = useState<string[]>([]);
  const [branches, setBranches] = useState<string[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);

  useEffect(() => {
    fetchFilterData();
  }, []);

  const fetchFilterData = async () => {
    const { data, error } = await supabase
      .from("papers")
      .select("college, branch, subject, year");

    if (error) {
      console.log(error);
      return;
    }

    const uniqueColleges = [
      ...new Set(data.map((p) => p.college)),
    ];

    const uniqueBranches = [
      ...new Set(data.map((p) => p.branch)),
    ];

    const uniqueSubjects = [
      ...new Set(data.map((p) => p.subject)),
    ];

    const uniqueYears = [
      ...new Set(data.map((p) => p.year)),
    ];

    setColleges(uniqueColleges);
    setBranches(uniqueBranches);
    setSubjects(uniqueSubjects);
    setYears(uniqueYears.sort().reverse());
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">

        <select
          value={filters.college}
          onChange={(e) =>
            setFilters({
              ...filters,
              college: e.target.value,
            })
          }
          className="glass p-3 rounded-xl"
        >
          <option value="">College</option>

          {colleges.map((college) => (
            <option key={college} value={college}>
              {college}
            </option>
          ))}
        </select>

        <select
          value={filters.branch}
          onChange={(e) =>
            setFilters({
              ...filters,
              branch: e.target.value,
            })
          }
          className="glass p-3 rounded-xl"
        >
          <option value="">Branch</option>

          {branches.map((branch) => (
            <option key={branch} value={branch}>
              {branch}
            </option>
          ))}
        </select>

        <select
          value={filters.semester}
          onChange={(e) =>
            setFilters({
              ...filters,
              semester: e.target.value,
            })
          }
          className="glass p-3 rounded-xl"
        >
          <option value="">Semester</option>

          {[1,2,3,4,5,6,7,8].map((sem) => (
            <option key={sem} value={sem}>
              {sem}
            </option>
          ))}
        </select>

        <select
          value={filters.subject}
          onChange={(e) =>
            setFilters({
              ...filters,
              subject: e.target.value,
            })
          }
          className="glass p-3 rounded-xl"
        >
          <option value="">Subject</option>

          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>

        <select
          value={filters.year}
          onChange={(e) =>
            setFilters({
              ...filters,
              year: e.target.value,
            })
          }
          className="glass p-3 rounded-xl"
        >
          <option value="">Year</option>

          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <select
          value={filters.examType}
          onChange={(e) =>
            setFilters({
              ...filters,
              examType: e.target.value,
            })
          }
          className="glass p-3 rounded-xl"
        >
          <option value="">Exam Type</option>
          <option value="Mid Sem 1">Mid Sem 1</option>
          <option value="Mid Sem 2">Mid Sem 2</option>
          <option value="End Sem">End Sem</option>
        </select>

      </div>
    </section>
  );
}
