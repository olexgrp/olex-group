import Image from "next/image";
import Link from "next/link";
import AboutSection from "../components/AboutSection";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden pt-[160px]">
        <Image
          src="/hero.png"
          alt="Olex Group - Maszyny przemysłowe"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute inset-0 flex flex-col justify-center px-16 text-white max-w-5xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Profesjonalne Wózki i Maszyny
          </h1>

          <p className="text-lg mb-8 max-w-xl text-gray-200">
            Sprzedaż nowych i używanych maszyn przemysłowych oraz usługi transportowe.
          </p>

          <Link
            href="/oferta"
            className="bg-yellow-500 text-black px-8 py-4 font-bold w-fit rounded-md hover:bg-yellow-400 transition"
          >
            Nasza oferta
          </Link>
        </div>
      </section>

      {/* O NAS */}
      <AboutSection />
    </>
  );
}