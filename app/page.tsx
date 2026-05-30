"use client";

import Hero from "@/components/Hero";
import Filters from "@/components/Filters";
import UploadPopup from "@/components/UploadPopup";
import PaperGrid from "@/components/PaperGrid";
import { useState } from "react";

export default function Home() {
  const [filters, setFilters] = useState({
    college: "",
    branch: "",
    semester: "",
    subject: "",
    year: "",
    examType: "",
  });

  return (
    <>
      <Hero />

      <Filters filters={filters} setFilters={setFilters} />

      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 16px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: "#fff" }}>
          Latest Papers
        </h2>
        <PaperGrid filters={filters} />
      </section>

      <UploadPopup />
    </>
  );
}
