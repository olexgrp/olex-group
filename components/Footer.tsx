import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-screen-xl mx-auto px-12 py-16 grid md:grid-cols-3 gap-12">

        {/* LOGO + OPIS */}
        <div>
          <Image
            src="/logoreverse.png"
            alt="Olex Group"
            width={180}
            height={80}
            className="mb-6"
          />
          <p className="text-gray-400 text-sm leading-relaxed">
            Profesjonalna sprzedaż nowych i używanych maszyn przemysłowych.
            Oferujemy również transport oraz wsparcie serwisowe.
          </p>
        </div>

        {/* SZYBKIE LINKI */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-yellow-500">
            Szybkie linki
          </h3>
          <ul className="space-y-3 text-gray-400">
            <li><Link href="/">Firma</Link></li>
            <li><Link href="/oferta">Oferta</Link></li>
            <li><Link href="/uslugi">Usługi</Link></li>
            <li><Link href="/kontakt">Kontakt</Link></li>
          </ul>
        </div>

        {/* KONTAKT */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-yellow-500">
            Kontakt
          </h3>
          <div className="space-y-3 text-gray-400">
            <p>📞 +48 696 794 108</p>
            <p>✉  olexgrp@gmail.com</p>
            <p>📍 62-510 Konin ul Przemysłowa 120</p>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Olex Group. Wszelkie prawa zastrzeżone.
      </div>
    </footer>
  );
}