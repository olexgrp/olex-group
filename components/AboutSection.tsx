"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <section
      ref={ref}
      className={`w-full bg-black text-white py-28 px-6 transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      }`}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEWA STRONA – TEKST */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-yellow-500">
            O nas
          </h2>

          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            <strong className="text-white">Olex Group</strong> to firma
            specjalizująca się w sprzedaży nowych i używanych maszyn
            przemysłowych oraz kompleksowej obsłudze w zakresie transportu,
            surowców i gospodarki odpadami.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Dostarczamy sprawdzone rozwiązania dla firm z sektora
            przemysłowego, budowlanego i logistycznego, oferując doradztwo,
            sprzedaż oraz sprowadzanie maszyn na zamówienie.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed">
            Stawiamy na jakość, terminowość i profesjonalizm,
            budując długofalowe relacje z naszymi partnerami.
          </p>
        </div>

        {/* PRAWA STRONA – GRAFIKA */}
        <div className="relative">
          <div className="absolute -inset-4 bg-yellow-500/20 blur-3xl"></div>
          <img
            src="/hero2.png"
            alt="Olex Group"
            className="relative rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}