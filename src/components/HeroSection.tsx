"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "@/lib/gsap-client";

export default function HeroSection() {
  const textRef = useRef<HTMLHeadingElement | null>(null);

  useGSAP(() => {
    if (!textRef.current) return;
    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2,
        immediateRender: false,
      }
    );
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center bg-fkb-navy text-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 bg-[url('/proje-sonrasi.png')] bg-cover bg-center mix-blend-overlay"
        aria-hidden
      />
      <div className="z-10 text-center px-4 flex flex-col items-center">
        <div className="mb-6 flex w-full justify-center sm:mb-8">
          <div
            className="inline-flex w-max max-w-full items-center justify-center rounded-full px-8 py-5 sm:px-10 sm:py-6 md:px-12 md:py-7"
            style={{ backgroundColor: "#ffffff" }}
          >
            <div className="flex h-32 w-max min-w-0 max-w-[min(98vw,56rem)] max-h-32 items-center sm:h-40 sm:max-h-40 md:h-48 md:max-h-48">
              <Image
                src="/logo.png"
                alt="FKB Dekorasyon"
                width={960}
                height={320}
                className="h-full w-auto object-contain object-center"
                priority
                sizes="(max-width: 1024px) 98vw, 56rem"
              />
            </div>
          </div>
        </div>
        <h1
          ref={textRef}
          className="text-5xl md:text-7xl font-bold font-serif mb-6 text-fkb-red tracking-tight"
        >
          {`İzmir'de 25 Yıllık Güven.`}
        </h1>
        <p className="text-xl md:text-2xl font-light text-gray-300 max-w-3xl mx-auto mb-8">
          {`2000 yılından bugüne, Ege Bölgesi'nde estetik, sağlam ve modern yaşam alanları inşa eden güvenilir çözüm ortağınız.`}
        </p>
        <a
          href="#projeler"
          className="inline-block px-8 py-4 bg-fkb-red text-white font-semibold rounded-lg hover:bg-white hover:text-fkb-navy transition-colors duration-300 shadow-lg"
        >
          Projelerimizi Keşfedin
        </a>
      </div>
    </section>
  );
}
