"use client";

import { useState } from "react";
import { resorts } from "@/data/resorts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResortCard from "@/components/ResortCard";
import FilterBar from "@/components/FilterBar";

export default function HomePage() {
  const [filteredResorts, setFilteredResorts] = useState(resorts);
  const [filters, setFilters] = useState({
    query: "",
    region: "",
    maxPrice: "",
    trails: "",
    rating: "",
  });

  const handleFilterChange = (next: typeof filters) => {
    setFilters(next);
    let result = resorts;

    if (next.query) {
      const q = next.query.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.region.toLowerCase().includes(q)
      );
    }
    if (next.region) {
      result = result.filter((r) => r.region === next.region);
    }
    if (next.maxPrice) {
      const max = Number(next.maxPrice);
      result = result.filter((r) => r.skipass.adultDay <= max);
    }
    if (next.trails) {
      result = result.filter((r) => Number(r.trails[next.trails as keyof typeof r.trails]) > 0);
    }
    if (next.rating) {
      result = result.filter((r) => r.rating >= Number(next.rating));
    }

    setFilteredResorts(result);
  };

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto w-full px-4 py-8 md:px-6 lg:px-8">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 mb-8 border border-blue-100/50 shadow-sm shadow-blue-100/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <div className="relative z-10">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground text-balance mb-3 tracking-tight">
              Горнолыжные курорты России
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Найдите идеальный курорт для катания: схемы трасс, цены на
              скипассы, отзывы и сравнение по фильтрам.
            </p>
          </div>
        </section>

        <FilterBar onChange={handleFilterChange} />

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">
            Курорты ({filteredResorts.length})
          </h2>
          {filters.query || filters.region || filters.maxPrice || filters.trails || filters.rating ? (
            <button
              onClick={() => handleFilterChange({ query: "", region: "", maxPrice: "", trails: "", rating: "" })}
              className="text-sm text-muted-foreground hover:text-foreground underline"
            >
              Сбросить фильтры
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResorts.map((resort) => (
            <ResortCard key={resort.slug} resort={resort} />
          ))}
        </div>

        {filteredResorts.length === 0 && (
          <div className="text-center py-16 bg-card border border-border rounded-2xl p-8 shadow-sm">
            <p className="text-muted-foreground">
              Курорты не найдены. Попробуйте изменить фильтры.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}