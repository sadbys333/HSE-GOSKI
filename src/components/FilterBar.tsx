"use client";

import { useState, FormEvent } from "react";
import { Search, X, SlidersHorizontal, Star, Mountain } from "lucide-react";

interface FilterBarProps {
  onChange: (filters: {
    query: string;
    region: string;
    maxPrice: string;
    trails: string;
    rating: string;
  }) => void;
}

const REGIONS = [
  "Краснодарский край",
  "Карчаево-Черкесия",
  "Кемеровская область",
  "Оренбургская область",
  "Респ. Башкортостан",
] as const;

export default function FilterBar({ onChange }: FilterBarProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [trails, setTrails] = useState("");
  const [rating, setRating] = useState("");

  const hasActiveFilters =
    Boolean(query) ||
    Boolean(region) ||
    Boolean(maxPrice) ||
    Boolean(trails) ||
    Boolean(rating);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onChange({ query, region, maxPrice, trails, rating });
  };

  const resetFilters = () => {
    setQuery("");
    setRegion("");
    setMaxPrice("");
    setTrails("");
    setRating("");
    onChange({ query: "", region: "", maxPrice: "", trails: "", rating: "" });
  };

  return (
    <div className="bg-card border-2 border-border rounded-2xl p-6 mb-8 shadow-sm shadow-gray-200/60">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          Фильтры и поиск
        </h3>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-muted-foreground hover:text-foreground underline"
          >
            Сбросить
          </button>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="flex items-center gap-2 relative flex-1">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Поиск курорта…"
              className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Все регионы</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Любая цена</option>
            <option value="2000">До 2 000 ₽</option>
            <option value="3000">2 000–3 000 ₽</option>
            <option value="5000">3 000–5 000 ₽</option>
            <option value="99999">От 5 000 ₽</option>
          </select>

          <select
            value={trails}
            onChange={(e) => setTrails(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Все трассы</option>
            <option value="green">Зелёные (для новичков)</option>
            <option value="blue">Синие</option>
            <option value="red">Красные</option>
            <option value="black">Чёрные (профи)</option>
          </select>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Любой рейтинг</option>
            <option value="4.5">4.5★ и выше</option>
            <option value="4.0">4.0★ и выше</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/40 hover:bg-blue-700 hover:shadow-blue-500/60 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
          <Mountain className="w-4 h-4" />
          Подобрать курорт
        </button>
      </form>
    </div>
  );
}