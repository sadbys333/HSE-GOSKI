"use client";

import Link from "next/link";
import { Star, MapPin, Ticket, ChevronRight } from "lucide-react";
import { Resort } from "@/data/resorts";

interface ResortCardProps {
  resort: Resort;
}

export default function ResortCard({ resort }: ResortCardProps) {
  return (
    <Link
      href={`/resorts/${resort.slug}`}
      className="group block card-resort"
    >
      <div className="relative h-48 overflow-hidden rounded-t-xl">
        <img
          src={resort.image}
          alt={resort.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-95 group-hover:opacity-100"
          onError={(e) => {
            (e.target as HTMLImageElement).className =
              "w-full h-full object-cover opacity-0";
          }}
        />
        {/* затемнение снизу для читаемости названия */}
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {/* название курорта белым текстом на темном фоне */}
        <div className="absolute bottom-2 left-2 right-2">
          <span className="inline-block bg-black/70 backdrop-blur-md text-white font-semibold text-sm px-3 py-1.5 rounded-lg shadow-sm border border-white/30">
            {resort.name}
          </span>
        </div>
        {/* рейтинг в углу на темном фоне */}
        <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-1 rounded-md shadow-sm border border-white/30">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-bold text-white">{resort.rating}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded font-medium">
            {resort.region}
          </span>
        </div>
        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-lg mb-2">
          {resort.name}
        </h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>{resort.trails.totalKm} км трасс</span>
          </div>
          <div className="flex items-center gap-1">
            <Ticket className="w-3 h-3" />
            <span>от {resort.skipass.adultDay.toLocaleString("ru-RU")} ₽</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm font-medium text-primary">
          <span>Подробнее</span>
          <ChevronRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  );
}