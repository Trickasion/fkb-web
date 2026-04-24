"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { isSanityConfigured } from "@/lib/sanity.config";
import { urlFor } from "@/lib/sanity.client";
import type { SanityProjectCard } from "@/types/sanity";

const categoryLabel: Record<string, string> = {
  "ic-mimari": "İç Mimari",
  "dis-cephe": "Dış Cephe",
  "anahtar-teslim": "Anahtar Teslim",
  peyzaj: "Peyzaj",
};

const staticFallback = [
  {
    key: "salon",
    src: "/gallery-salon.png",
    title: "Salon Dekorasyonu",
    alt: "Modern açık plan salon dekorasyonu",
  },
  {
    key: "mutfak",
    src: "/gallery-mutfak.png",
    title: "Mutfak Tasarımı",
    alt: "Çağdaş mutfak tasarımı",
  },
  {
    key: "yatak",
    src: "/gallery-yatak-odasi.png",
    title: "Yatak odası",
    alt: "Ahşap detaylı yatak odası",
  },
  {
    key: "peyzaj",
    src: "/gallery-peyzaj.png",
    title: "Ege Bahçe Düzenleme",
    alt: "Düzenlenmiş bahçe ve peyzaj",
  },
  {
    key: "ofis",
    src: "/gallery-ofis.png",
    title: "Çalışma alanı",
    alt: "Özel tasarım çalışma masası ve raf sistemi",
  },
];

type LightboxData = { src: string; alt: string; title?: string | null };

function isImageSource(
  v: unknown
): v is Parameters<typeof urlFor>[0] {
  return v != null && typeof v === "object" && ("asset" in v || "_type" in v);
}

type Props = {
  initialProjects: SanityProjectCard[];
};

const overlayTransition = { duration: 0.32, ease: [0.22, 1, 0.36, 1] } as const;
const imageSpring = { type: "spring" as const, damping: 28, stiffness: 320, mass: 0.6 };

/** Tam ekrandan çık / küçült (basit 4 köşe ok) */
function MinimizeArrowsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
    </svg>
  );
}

export default function ProjectGallery({ initialProjects }: Props) {
  const showCms = isSanityConfigured && initialProjects.length > 0;
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  const openLightbox = useCallback((data: LightboxData) => {
    setLightbox(data);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, closeLightbox]);

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-fkb-navy mb-4">
          Tamamlanan Projeler
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {`İzmir ve Ege Bölgesi'nde hayata geçirdiğimiz bazı çalışmalar. Görsellere dokunun veya tıklayın.`}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {lightbox && (
          <motion.div
            key={lightbox.src}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={overlayTransition}
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default bg-fkb-navy/88 backdrop-blur-md"
              aria-label="Görüntüyü küçült (kapat)"
              onClick={closeLightbox}
            />
            <div className="absolute left-0 right-0 top-0 z-[102] flex items-start justify-between gap-3 p-3 sm:p-5 pointer-events-none">
              <button
                type="button"
                onClick={closeLightbox}
                className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-white/20 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white/80"
                aria-label="Görüntüyü küçült"
              >
                <MinimizeArrowsIcon className="h-4 w-4 shrink-0 opacity-90" />
                Küçült
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white backdrop-blur-md transition hover:bg-white/20 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white/80"
                aria-label="Kapat"
                title="Kapat (Esc)"
              >
                ×
              </button>
            </div>
            <motion.div
              className="relative z-[101] flex max-h-[min(90vh,900px)] w-full max-w-[min(100%,1200px)] flex-col items-center"
              initial={{ scale: 0.88, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              transition={imageSpring}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[min(78vh,820px)] w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/20"
              />
              {lightbox.title && (
                <p className="mt-4 max-w-2xl px-2 text-center text-base font-semibold text-white drop-shadow-md sm:text-lg">
                  {lightbox.title}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showCms && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialProjects.map((project) => (
            <article
              key={project._id}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                {isImageSource(project.afterImage) ? (
                  <button
                    type="button"
                    className="relative block h-64 w-full cursor-zoom-in overflow-hidden text-left"
                    onClick={() => {
                      const ref = project.afterImage;
                      if (!isImageSource(ref)) return;
                      openLightbox({
                        src: urlFor(ref)
                          .width(1920)
                          .height(1440)
                          .fit("max")
                          .auto("format")
                          .url(),
                        alt: project.title ?? "FKB projesi",
                        title: project.title,
                      });
                    }}
                  >
                    <img
                      src={urlFor(project.afterImage).width(800).height(600).fit("crop").url()}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      loading="lazy"
                      aria-hidden
                    />
                    <span className="sr-only">Büyütmek için aç: {project.title}</span>
                  </button>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-200 text-sm text-slate-500">
                    Görsel yok
                  </div>
                )}
                {project.category && (
                  <div className="pointer-events-none absolute top-4 left-4 z-10 bg-white/90 px-4 py-1 rounded-full backdrop-blur-sm">
                    <span className="text-sm font-semibold text-fkb-red">
                      {categoryLabel[project.category] ?? project.category}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6 border border-t-0 border-gray-100 rounded-b-2xl">
                <h3 className="text-xl font-bold text-fkb-navy mb-2">{project.title}</h3>
                {project.description && (
                  <p className="text-gray-600 line-clamp-2">{project.description}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {isSanityConfigured && initialProjects.length === 0 && (
        <p className="text-center text-gray-500 py-12">Henüz panelde proje yok. Sanity Studio’da kayıt ekleyin.</p>
      )}

      {!isSanityConfigured && (
        <div className="space-y-6">
          <p className="text-center text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-xl mx-auto">
            CMS için kökteki <code className="font-mono">.env.local</code> dosyasına{" "}
            <code className="font-mono">NEXT_PUBLIC_SANITY_PROJECT_ID</code> ekleyin. Şimdilik
            örnek görseller gösteriliyor.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {staticFallback.map((item) => (
              <button
                type="button"
                key={item.key}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition-shadow duration-300 hover:shadow-md"
                onClick={() => openLightbox({ src: item.src, alt: item.alt, title: item.title })}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  aria-hidden
                />
                <span className="sr-only">Büyütmek için aç: {item.title}</span>
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-fkb-navy/90 to-transparent p-4 pt-12">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
