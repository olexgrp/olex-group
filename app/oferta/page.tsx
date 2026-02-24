"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function OfertaPage() {
  const router = useRouter();
  const [forklifts, setForklifts] = useState<any[]>([]);

  const defaultFilters = {
    price: 200000,
    manufacturer: "Wszystkie",
    driveType: "Wszystkie",
    condition: "Wszystkie",
    mastType: "Wszystkie",
    engine: "Wszystkie",
    cabin: "Wszystkie",
    year: [1983, 2026],
    capacity: [800, 28000],
    liftHeight: [2500, 9500],
    wheels: [0, 4],
  };

  const [filters, setFilters] = useState(defaultFilters);

  // 🔥 Pobieranie tylko aktywnych
  useEffect(() => {
    fetch("/api/forklifts")
      .then((res) => res.json())
      .then((data) => {
        const active = data.filter((f: any) => f.active === true);
        setForklifts(active);
      });
  }, []);

  // 🔥 Filtrowanie
  const filtered = useMemo(() => {
    return forklifts.filter((f) => {
      return (
        (!f.price || f.price <= filters.price) &&
        (!f.year || (f.year >= filters.year[0] && f.year <= filters.year[1])) &&
        (!f.capacity || (f.capacity >= filters.capacity[0] && f.capacity <= filters.capacity[1])) &&
        (!f.liftHeight || (f.liftHeight >= filters.liftHeight[0] && f.liftHeight <= filters.liftHeight[1])) &&
        (!f.wheels || (f.wheels >= filters.wheels[0] && f.wheels <= filters.wheels[1])) &&
        (filters.manufacturer === "Wszystkie" || f.manufacturer?.trim() === filters.manufacturer) &&
        (filters.driveType === "Wszystkie" || f.driveType?.trim() === filters.driveType) &&
        (filters.condition === "Wszystkie" || f.condition?.trim() === filters.condition) &&
        (filters.mastType === "Wszystkie" || f.mastType?.trim() === filters.mastType) &&
        (filters.engine === "Wszystkie" || f.engine?.trim() === filters.engine) &&
        (filters.cabin === "Wszystkie" || f.cabin?.trim() === filters.cabin)
      );
    });
  }, [forklifts, filters]);

  const handleRangeChange = (key: string, index: number, value: number) => {
    setFilters((prev: any) => {
      const updated = [...prev[key]];
      updated[index] = value;
      return { ...prev, [key]: updated };
    });
  };

  const resetFilters = () => setFilters(defaultFilters);

  return (
    <main className="min-h-screen bg-black py-16 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-12">Nasza oferta</h1>

        <div className="grid grid-cols-4 gap-10">

          {/* FILTRY */}
          <div className="col-span-1 bg-zinc-900 p-6 rounded-xl space-y-6 h-fit">

            {/* CENA */}
            <div>
              <label className="block text-sm mb-2">Cena (PLN)</label>
              <input
                type="range"
                min="0"
                max="200000"
                step="1000"
                value={filters.price}
                onChange={(e) =>
                  setFilters({ ...filters, price: Number(e.target.value) })
                }
                className="w-full accent-yellow-500"
              />
              <div className="text-sm mt-1 text-yellow-400">
                do {filters.price.toLocaleString()} zł
              </div>
            </div>

            {/* SELECTY */}
            {[
              { label: "Producent", key: "manufacturer" },
              { label: "Rodzaj napędu", key: "driveType" },
              { label: "Stan", key: "condition" },
              { label: "Rodzaj masztu", key: "mastType" },
              { label: "Silnik", key: "engine" },
              { label: "Kabina", key: "cabin" },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm mb-2">{item.label}</label>
                <select
                  value={(filters as any)[item.key]}
                  onChange={(e) =>
                    setFilters({ ...filters, [item.key]: e.target.value })
                  }
                  className="w-full bg-black border border-gray-600 p-2 rounded"
                >
                  <option>Wszystkie</option>
                </select>
              </div>
            ))}

            {/* RANGE */}
            {[
              { label: "Rok produkcji", key: "year", min: 1983, max: 2026, unit: "" },
              { label: "Udźwig", key: "capacity", min: 800, max: 28000, unit: "kg" },
              { label: "Wysokość podnoszenia", key: "liftHeight", min: 2500, max: 9500, unit: "mm" },
              { label: "Liczba kół", key: "wheels", min: 0, max: 4, unit: "" },
            ].map((item) => (
              <div key={item.key}>
                <label className="block text-sm mb-2">{item.label}</label>
                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  value={(filters as any)[item.key][1]}
                  onChange={(e) =>
                    handleRangeChange(item.key, 1, Number(e.target.value))
                  }
                  className="w-full accent-yellow-500"
                />
                <div className="text-xs mt-1">
                  {item.min} - {(filters as any)[item.key][1]} {item.unit}
                </div>
              </div>
            ))}

            <button
              onClick={resetFilters}
              className="w-full bg-gray-700 hover:bg-gray-600 p-3 rounded mt-4"
            >
              WYCZYŚĆ FILTRY
            </button>
          </div>

          {/* LISTA */}
          <div className="col-span-3">
            {filtered.length === 0 && (
              <p className="text-gray-400">
                Brak wózków spełniających kryteria.
              </p>
            )}

            <div className="grid grid-cols-3 gap-8">
              {filtered.map((forklift) => (
                <div
                  key={forklift._id}
                  onClick={() => router.push(`/oferta/${forklift._id}`)}
                  className="bg-white text-black rounded-xl shadow-xl overflow-hidden hover:scale-105 transition cursor-pointer"
                >
                  <div className="relative h-56">
                    <Image
                      src={forklift.mainImage}
                      alt={forklift.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-2">
                      {forklift.manufacturer} {forklift.model}
                    </h3>

                    <p className="text-sm text-gray-600">
                      Rok: {forklift.year}
                    </p>

                    <p className="text-sm text-gray-600">
                      Udźwig: {forklift.capacity} kg
                    </p>

                    <p className="text-2xl font-bold text-yellow-500 mt-3">
                      {forklift.price.toLocaleString()} zł
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}