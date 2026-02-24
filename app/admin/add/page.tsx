"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddForkliftPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    manufacturer: "",
    model: "",
    year: "",
    capacity: "",
    liftHeight: "",
    driveType: "",
    price: "",
    description: "",
    mainImage: "",
    gallery: "",
    active: true,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const res = await fetch("/api/forklifts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        year: Number(form.year),
        capacity: Number(form.capacity),
        liftHeight: Number(form.liftHeight),
        price: Number(form.price),
        gallery: form.gallery
          .split(",")
          .map((img) => img.trim())
          .filter((img) => img !== ""),
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setMessage(data.error || "Błąd dodawania");
      return;
    }

    setMessage("✅ Wózek dodany!");
    setTimeout(() => router.push("/admin"), 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto bg-zinc-900 p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-8">Dodaj Wózek Widłowy</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

          <input name="name" placeholder="Nazwa" onChange={handleChange} className="input" required />
          <input name="manufacturer" placeholder="Producent" onChange={handleChange} className="input" required />
          <input name="model" placeholder="Model" onChange={handleChange} className="input" required />
          <input name="year" placeholder="Rok" type="number" onChange={handleChange} className="input" required />

          <input name="capacity" placeholder="Udźwig (kg)" type="number" onChange={handleChange} className="input" required />
          <input name="liftHeight" placeholder="Wysokość podnoszenia (mm)" type="number" onChange={handleChange} className="input" required />
          <input name="driveType" placeholder="Typ napędu (diesel/elektryczny/gaz)" onChange={handleChange} className="input" required />
          <input name="price" placeholder="Cena (PLN)" type="number" onChange={handleChange} className="input" required />

          <input name="mainImage" placeholder="URL głównego zdjęcia" onChange={handleChange} className="input col-span-2" required />
          <input name="gallery" placeholder="Galeria (URL, URL, URL)" onChange={handleChange} className="input col-span-2" />

          <textarea name="description" placeholder="Opis" onChange={handleChange} className="input col-span-2 h-32" required />

          <label className="flex items-center gap-3 col-span-2">
            <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
            Aktywny (widoczny na stronie)
          </label>

          <button
            type="submit"
            disabled={loading}
            className="col-span-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-xl transition"
          >
            {loading ? "Dodawanie..." : "Dodaj Wózek"}
          </button>

          {message && (
            <div className="col-span-2 text-center mt-4 text-red-400">
              {message}
            </div>
          )}
        </form>
      </div>

      <style jsx>{`
        .input {
          background: #18181b;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #333;
          outline: none;
        }
        .input:focus {
          border-color: #eab308;
        }
      `}</style>
    </div>
  );
}