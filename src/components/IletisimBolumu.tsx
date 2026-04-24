"use client";

import { useState, type FormEvent } from "react";

export default function IletisimBolumu() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Mesajınız başarıyla iletildi. En kısa sürede dönüş yapacağız.");
  };

  return (
    <section id="iletisim" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-serif font-bold text-fkb-navy mb-6">
              Yeni Projeniz İçin
              <br />
              <span className="text-fkb-red">İlk Adımı Atın.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {`İzmir ve Ege Bölgesi'ndeki tadilat, mimari ve inşaat projeleriniz için yanınızdayız. Ofisimize kahve içmeye bekleriz.`}
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-fkb-red text-xl">
                  📍
                </div>
                <div>
                  <h4 className="font-semibold text-fkb-navy">Adres</h4>
                  <p className="text-gray-600">Doğanlar, 1614. Sk. No:4, 35050 Bornova/İzmir</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-fkb-red text-xl">
                  📞
                </div>
                <div>
                  <h4 className="font-semibold text-fkb-navy">Telefon</h4>
                  <a
                    href="tel:+905013294316"
                    className="text-gray-600 hover:text-fkb-red transition"
                  >
                    0501 329 43 16
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-fkb-red text-xl">
                  ✉️
                </div>
                <div>
                  <h4 className="font-semibold text-fkb-navy">E-posta</h4>
                  <a
                    href="mailto:bilgi@fkbdekorasyon.com.tr"
                    className="text-gray-600 hover:text-fkb-red transition"
                  >
                    bilgi@fkbdekorasyon.com.tr
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg">
            {status && (
              <p
                className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800"
                role="status"
              >
                {status}
              </p>
            )}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="ad"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-fkb-red bg-white"
                  autoComplete="name"
                  required
                />
                <input
                  type="tel"
                  name="telefon"
                  placeholder="Telefon Numaranız"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-fkb-red bg-white"
                  autoComplete="tel"
                />
              </div>
              <textarea
                name="mesaj"
                rows={4}
                placeholder="Projenizden kısaca bahsedin..."
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-fkb-red bg-white"
                required
              />
              <button
                type="submit"
                className="w-full bg-fkb-navy text-white font-semibold py-4 rounded-lg hover:bg-fkb-red transition-colors duration-300"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
