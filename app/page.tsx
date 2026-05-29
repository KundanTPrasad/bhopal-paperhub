"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Filters from "@/components/Filters";
import Footer from "@/components/Footer";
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
return ( <main className="min-h-screen">


  <Navbar />

  <Hero />

    <Filters
         filters={filters}
        setFilters={setFilters}
    />

  <section className="max-w-7xl mx-auto px-4 py-12">

    <h2 className="text-3xl font-bold mb-8">
      Latest Papers
    </h2>

   <PaperGrid filters={filters} />
  </section>

  <UploadPopup />

  <Footer />

</main>


);
}
