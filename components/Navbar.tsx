"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-[1000] h-20">
      <div className="max-w-screen-xl mx-auto px-5 h-full flex items-center">

        {/* LOGO */}
        <Link href="/" className="mr-12 flex items-center">
          <Image
            src="/logo2.png"
            alt="Olex Group"
            width={600}
            height={1240}
            className="h-[80px] w-auto"
            priority
          />
        </Link>

        {/* LANGUAGE SWITCH */}
        <div className="flex items-center gap-2 mr-12 text-[15px] font-semibold text-gray-600">
          <Link href="/" className="hover:text-black transition duration-200">
            PL
          </Link>
          <span className="text-gray-400">|</span>
          <Link href="/en" className="hover:text-black transition duration-200">
            EN
          </Link>
        </div>

        {/* FIRMA */}
        <Link
          href="/"
          className="mr-12 text-[18px] font-bold text-black hover:text-yellow-600 hover:scale-105 transition duration-200"
        >
          Firma
        </Link>

        {/* MENU */}
        <div className="flex items-center gap-14 text-[18px] font-bold text-black tracking-wide">

          {/* OFERTA */}
          <div className="relative group">
            <Link
              href="/oferta"
              className="hover:text-yellow-600 hover:scale-105 transition duration-200"
            >
              Oferta
            </Link>

            <div className="absolute left-0 top-full w-64 bg-white shadow-2xl rounded-lg border z-[2000] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
              
              <Link
                href="/oferta/nowe"
                className="block px-6 py-4 hover:bg-gray-100"
              >
                Nowe maszyny
              </Link>

              <Link
                href="/oferta/uzywane"
                className="block px-6 py-4 hover:bg-gray-100"
              >
                Używane maszyny
              </Link>

              <Link
                href="/oferta/czesci"
                className="block px-6 py-4 hover:bg-gray-100"
              >
                Części
              </Link>

            </div>
          </div>

          <Link
            href="/uslugi"
            className="hover:text-yellow-600 hover:scale-105 transition duration-200"
          >
            Usługi
          </Link>

          <Link
            href="/surowce"
            className="hover:text-yellow-600 hover:scale-105 transition duration-200"
          >
            Surowce
          </Link>

          <Link
            href="/transport"
            className="hover:text-yellow-600 hover:scale-105 transition duration-200"
          >
            Transport
          </Link>

          <Link
            href="/kontakt"
            className="hover:text-yellow-600 hover:scale-105 transition duration-200"
          >
            Kontakt
          </Link>
        </div>

        {/* TELEFON */}
        <div className="ml-auto pl-16">
          <a
            href="tel:+48666794108"
            className="text-[18px] font-bold text-black whitespace-nowrap hover:text-yellow-600 transition duration-200"
          >
            +48 666 794 108
          </a>
        </div>

      </div>
    </nav>
  );
}