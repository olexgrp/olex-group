"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

export default function ForkliftDetailsPage() {
  const { id } = useParams();
  const [forklift, setForklift] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetch("/api/forklifts")
      .then(res => res.json())
      .then(data => {
        const found = data.find((f: any) => f._id === id);
        setForklift(found || null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="min-h-screen bg-white" />;
  if (!forklift) return <div>Nie znaleziono produktu</div>;

  return (
    <main className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* GÓRA */}
        <div className="grid grid-cols-2 gap-16 mb-16">

          {/* ZDJĘCIE */}
          <div className="relative h-[500px] border rounded-xl overflow-hidden">
            <Image
              src={forklift.mainImage}
              alt={forklift.name}
              fill
              className="object-contain"
            />
          </div>

          {/* PRAWA STRONA */}
          <div>
            <h1 className="text-4xl font-bold mb-4">
              {forklift.manufacturer} {forklift.model}
            </h1>

            <p className="text-gray-500 mb-2">
              ID produktu: {forklift._id}
            </p>

            <p className="text-3xl font-bold text-green-600 mb-6">
              {forklift.price.toLocaleString()} zł
            </p>

            <div className="flex gap-4 mb-8">
              <button className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition">
                ZAPYTAJ O SZCZEGÓŁY
              </button>
              <button className="bg-gray-800 text-white px-6 py-3 rounded hover:bg-black transition">
                ZADZWOŃ I ZAPYTAJ
              </button>
            </div>

            <p className="text-gray-600">
              {forklift.description}
            </p>
          </div>
        </div>

        {/* PARAMETRY */}
        <div className="grid grid-cols-2 gap-16 mb-16">

          <div>
            <h2 className="text-xl font-semibold mb-6 border-b pb-2">
              Główne parametry
            </h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span>Rok produkcji</span>
                <span>{forklift.year}</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Udźwig</span>
                <span>{forklift.capacity} kg</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Wysokość podnoszenia</span>
                <span>{forklift.liftHeight} mm</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Rodzaj napędu</span>
                <span>{forklift.driveType}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-6 border-b pb-2">
              Dane uzupełniające
            </h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span>Producent</span>
                <span>{forklift.manufacturer}</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Model</span>
                <span>{forklift.model}</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>ID</span>
                <span>{forklift._id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* FORMULARZ */}
        <div className="border-t pt-12">
          <h2 className="text-2xl font-semibold mb-6">
            Wyślij zapytanie
          </h2>

          <form className="grid grid-cols-2 gap-6 max-w-4xl">
            <input
              type="text"
              placeholder="Imię i nazwisko"
              className="border p-3 rounded"
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="border p-3 rounded"
              required
            />

            <textarea
              placeholder={`Zapytanie dotyczące produktu ID: ${forklift._id}`}
              className="border p-3 rounded col-span-2"
              rows={5}
              required
            />

            <button
              type="submit"
              className="col-span-2 bg-green-600 text-white py-3 rounded hover:bg-green-700 transition"
            >
              Wyślij zapytanie
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}