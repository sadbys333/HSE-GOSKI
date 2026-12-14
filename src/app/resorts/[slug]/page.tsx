"use client";

import { notFound } from "next/navigation";
import { Star, MapPin, Ticket, User, Clock, MessageCircle } from "lucide-react";
import { resorts } from "@/data/resorts";

export default function ResortPage({
  params,
}: {
  params: { slug: string };
}) {
  const resort = resorts.find((r) => r.slug === params.slug);

  if (!resort) {
    notFound();
  }

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <>
      <div className="relative h-64 md:h-80 overflow-hidden bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200">
        <img
          src={resort.image}
          alt={resort.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).className =
              "w-full h-full object-cover opacity-0";
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200 opacity-60">
          <span className="text-blue-700 font-semibold text-lg">
            {resort.name}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                {resort.region}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white text-balance mt-1">
                {resort.name}
              </h1>
            </div>
            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/30 shadow-lg">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-white font-semibold">{resort.rating}</span>
              <span className="text-white/80 text-sm">({resort.reviews.length} отзывов)</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto w-full px-4 py-8 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section className="resort-section">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Схема трасс
              </h2>
              <div className="relative aspect-video bg-gradient-to-br from-blue-200 via-indigo-300 to-purple-300 rounded-xl overflow-hidden border-2 border-blue-300/50 shadow-inner">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center mb-3 shadow-lg backdrop-blur-sm border border-blue-400/50">
                    <MapPin className="w-8 h-8 text-blue-500" />
                  </div>
                  <span className="text-sm font-medium text-foreground/90">
                    Схема трасс курорта
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground text-center">
                Загрузите актуальную схему трасс на сайте курорта
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: "Зелёные", value: resort.trails.green, color: "text-green-600" },
                  { label: "Синие", value: resort.trails.blue, color: "text-blue-600" },
                  { label: "Красные", value: resort.trails.red, color: "text-red-600" },
                  { label: "Чёрные", value: resort.trails.black, color: "text-gray-800" },
                ].map((trail) => (
                  <div key={trail.label} className="text-center">
                    <div className="text-2xl font-bold text-foreground">{trail.value}</div>
                    <div className={`text-xs font-medium ${trail.color}`}>{trail.label}</div>
                  </div>
                ))}
                <div className="col-span-2 md:col-span-1 text-center border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-4">
                  <div className="text-2xl font-bold text-foreground">{resort.trails.totalKm}</div>
                  <div className="text-xs font-medium text-muted-foreground">км всего</div>
                </div>
              </div>
            </section>
            <section className="resort-section">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Ticket className="w-5 h-5 text-primary" />
                Цены на скипассы
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-3 text-sm font-medium text-muted-foreground">
                        Тип скипасса
                      </th>
                      <th className="pb-3 text-sm font-medium text-muted-foreground text-right">
                        Цена
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="py-4 text-foreground">Взрослый (1 день)</td>
                      <td className="py-4 text-right font-semibold text-primary">
                        {resort.skipass.adultDay.toLocaleString("ru-RU")} ₽
                      </td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-4 text-foreground">Ребёнок (1 день)</td>
                      <td className="py-4 text-right font-semibold text-primary">
                        {resort.skipass.childDay.toLocaleString("ru-RU")} ₽
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Сезон:{" "}
                {new Date(resort.skipass.seasonStart).toLocaleDateString("ru-RU")} –
                {new Date(resort.skipass.seasonEnd).toLocaleDateString("ru-RU")}
                {resort.skipass.note ? ` · ${resort.skipass.note}` : ""}
              </p>
            </section>
            <section className="resort-section">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                Отзывы
              </h2>
              <div className="space-y-4">
                {resort.reviews.map((review, i) => (
                  <div key={i} className="p-4 bg-secondary/50 rounded-xl border border-border/30 hover:bg-secondary/70 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{review.author}</span>
                        <div className="flex items-center gap-0.5 text-yellow-500">
                          {stars.map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-yellow-200"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.date).toLocaleDateString("ru-RU")}
                      </span>
                    </div>
                    <p className="text-foreground">{review.text}</p>
                  </div>
                ))}
                {resort.reviews.length === 0 && (
                  <p className="text-muted-foreground">Пока нет отзывов.</p>
                )}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <section className="resort-section sticky top-6">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Информация о курорте
              </h2>
              <div className="space-y-4">
                {resort.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-blue-50/50 border border-blue-100/50 hover:bg-blue-100/80 transition-colors">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-500 flex-shrink-0 shadow-md" />
                    <span className="text-foreground text-sm font-medium">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="resort-section">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Сезон
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Начало сезона</span>
                  <span className="text-foreground font-medium">
                    {new Date(resort.skipass.seasonStart).toLocaleDateString("ru-RU", {
                      day: "numeric",
                      month: "long",
                    })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Конец сезона</span>
                  <span className="text-foreground font-medium">
                    {new Date(resort.skipass.seasonEnd).toLocaleDateString("ru-RU", {
                      day: "numeric",
                      month: "long",
                    })}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}