"use client";

import { useState } from "react";

export default function KontaktPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Wiadomość wysłana ✅");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Błąd wysyłki ❌");
        console.error(data);
      }
    } catch (err) {
      console.error(err);
      setStatus("Błąd serwera ❌");
    }

    setLoading(false);
  };

  return (
    <main className="w-full bg-black text-white">

      {/* HERO */}
      <section className="py-24 text-center px-6">
        <h1 className="text-5xl font-bold text-yellow-400 mb-6">
          Kontakt
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Skontaktuj się z nami w sprawie maszyn przemysłowych,
          transportu oraz współpracy.
        </p>
      </section>

      {/* DANE KONTAKTOWE */}
      <section className="pb-24 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center max-w-6xl mx-auto">

          <div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">
              Telefon
            </h3>
            <p className="text-gray-300 text-lg">
              +48 696 794 108
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">
              Email
            </h3>
            <p className="text-gray-300 text-lg">
              olexgrp@gmail.com
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">
              Adres
            </h3>
            <p className="text-gray-300 text-lg">
              Przemysłowa 120<br />
              62-510 Konin
            </p>
          </div>

        </div>
      </section>

      {/* MAPA + FORMULARZ */}
      <section className="py-24 bg-black">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto px-6">

          {/* MAPA */}
          <div>
            <h2 className="text-3xl font-bold text-yellow-400 mb-6 text-center lg:text-left">
              Nasza lokalizacja
            </h2>

            <div className="h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2442.8831105538034!2d18.268620276914213!3d52.245506756515624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471b36a2bf5a3e11%3A0xcf0c85e9b5d96e9!2sPrzemys%C5%82owa%20120%2C%2062-510%20Konin!5e0!3m2!1spl!2spl!4v1771868153388!5m2!1spl!2spl"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* FORMULARZ */}
          <div className="flex items-center justify-center">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md space-y-6"
            >
              <h2 className="text-3xl font-bold text-yellow-400">
                Napisz do nas
              </h2>

              <input
                type="text"
                placeholder="Imię"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-yellow-400 outline-none"
              />

              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-yellow-400 outline-none"
              />

              <textarea
                placeholder="Wiadomość"
                required
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-yellow-400 outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-500 transition"
              >
                {loading ? "Wysyłanie..." : "Wyślij wiadomość"}
              </button>

              {status && (
                <p className="text-center">{status}</p>
              )}
            </form>
          </div>

        </div>
      </section>

    </main>
  );
}