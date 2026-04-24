"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import IletisimBolumu from "@/components/IletisimBolumu";
import ProjectGallery from "@/components/ProjectGallery";
import QuoteWizard from "@/components/QuoteWizard";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { SanityProject, SanityProjectCard } from "@/types/sanity";
import "@/lib/gsap-client";

type Props = {
  projects: SanityProject[];
  galleryProjects: SanityProjectCard[];
};

export default function HomePageClient({ projects, galleryProjects }: Props) {
  const containerRef = useRef<HTMLElement | null>(null);
  const featured = projects[0];
  const hasBeforeAfterCms = Boolean(
    featured?.afterUrl && featured?.beforeUrl
  );

  useGSAP(
    () => {
      const main = containerRef.current;
      if (!main) return;
      const sections = main.querySelectorAll("section");
      sections.forEach((section, index) => {
        if (index === 0) return;
        gsap.from(section, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 20%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    },
    { scope: containerRef, dependencies: [] }
  );

  return (
    <main ref={containerRef} className="min-h-screen bg-white">
      <HeroSection />

      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold text-fkb-navy mb-8">
            25 Yıllık Tecrübe, Sarsılmaz Güven
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            {`2000 yılında İzmir'de temellerini attığımız FKB Dekorasyon, çeyrek asırdır Ege Bölgesi'nde sadece yapılar değil, güven inşa ediyor. Hak ettiğiniz kaliteyi modern tasarımla buluşturuyoruz.`}
          </p>
        </div>
      </section>

      <section id="projeler" className="py-16 px-4 bg-slate-50">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-fkb-navy mb-3">FKB Dokunuşu</h2>
          <p className="text-gray-600">Sürükleyerek değişimi kendi gözlerinizle görün.</p>
        </div>
        {hasBeforeAfterCms && featured && (
          <p className="text-center text-sm text-gray-500 mb-4">
            Öne çıkan: {featured.title || "CMS projesi"}
          </p>
        )}
        <BeforeAfterSlider
          afterImageUrl={hasBeforeAfterCms ? featured?.afterUrl : undefined}
          beforeImageUrl={hasBeforeAfterCms ? featured?.beforeUrl : undefined}
        />
      </section>

      <section id="galeri" className="py-20 px-4">
        <ProjectGallery initialProjects={galleryProjects} />
      </section>

      <section
        id="teklif"
        className="py-24 px-4 bg-slate-50 relative"
      >
        <div className="absolute inset-0 bg-fkb-navy h-1/2 rounded-b-[4rem] pointer-events-none" aria-hidden />
        <div className="relative z-10 text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Projenizi Birlikte Planlayalım</h2>
          <p className="text-lg text-gray-300">Hayalinizdeki mekanı yaratmak için ilk adımı atın.</p>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <QuoteWizard />
        </div>
      </section>

      <IletisimBolumu />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
