"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";

const steps = [
  {
    id: 1,
    title: "Hangi hizmetle ilgileniyorsunuz?",
    options: ["Komple Tadilat", "İç Mimari Tasarım", "Dış Cephe & Boya", "Peyzaj & Bahçe"],
  },
  {
    id: 2,
    title: "Mekan türü nedir?",
    options: ["Villa", "Daire", "Ofis / Ticari", "Müstakil Ev"],
  },
  {
    id: 3,
    title: "Projenin lokasyonu neresi?",
    options: ["İzmir (Merkez)", "Çeşme / Urla / Seferihisar", "Ege Bölgesi (Diğer)", "Diğer"],
  },
] as const;

const COMPLETE_STEP = 99;

export default function QuoteWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelect = (option: string) => {
    setSelections((prev) => ({ ...prev, [`step${currentStep + 1}`]: option }));
    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      setCurrentStep(COMPLETE_STEP);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      ...selections,
      ad: fd.get("ad")?.toString() ?? "",
      telefon: fd.get("telefon")?.toString() ?? "",
    };
    setIsSubmitted(true);
    // İleride: await fetch("/api/quote", { method: "POST", body: JSON.stringify(body) })
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console -- geliştirme kontrolü
      console.debug("Teklif talebi", body);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-[2rem] shadow-[0_20px_50px_rgba(11,30,64,0.1)] border border-gray-100 relative overflow-hidden">
      {!isSubmitted && currentStep !== COMPLETE_STEP && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
          <div
            className="h-full bg-fkb-red transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        {currentStep < steps.length ? (
          <motion.div
            key={currentStep}
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <span className="text-fkb-red font-bold text-sm uppercase tracking-widest">
              Adım {currentStep + 1} / {steps.length}
            </span>
            <h3 className="text-3xl font-serif font-bold text-fkb-navy mt-2 mb-8">
              {steps[currentStep].title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {steps[currentStep].options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelect(opt)}
                  className="py-4 px-6 text-left border-2 border-gray-100 rounded-xl hover:border-fkb-red hover:bg-red-50 hover:text-fkb-red transition-all duration-300 font-medium text-gray-700 shadow-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        ) : !isSubmitted ? (
          <motion.div
            key="form"
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-3xl font-serif font-bold text-fkb-navy mb-2">Harika Seçimler!</h3>
            <p className="text-gray-600 mb-8">
              Detayları netleştirmek ve size özel teklifimizi hazırlamak için iletişim
              bilgilerinizi bırakın.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="ad"
                required
                placeholder="Adınız Soyadınız"
                className="w-full p-4 border-2 border-gray-100 rounded-xl focus:border-fkb-navy outline-none transition-colors"
                autoComplete="name"
              />
              <input
                type="tel"
                name="telefon"
                required
                placeholder="Telefon Numaranız"
                className="w-full p-4 border-2 border-gray-100 rounded-xl focus:border-fkb-navy outline-none transition-colors"
                autoComplete="tel"
              />
              <button
                type="submit"
                className="w-full bg-fkb-navy text-white py-4 rounded-xl font-bold text-lg hover:bg-fkb-red transition-colors shadow-lg mt-4"
              >
                Teklif İste
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={false}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-3xl font-serif font-bold text-fkb-navy mb-2">Talebiniz Alındı</h3>
            <p className="text-gray-600">
              Projenizle ilgili detayları inceleyip en kısa sürede{" "}
              <strong>0501 329 43 16</strong> numaralı hattan size dönüş yapacağız.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
