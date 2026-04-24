export default function Footer() {
  return (
    <footer className="bg-fkb-dark text-gray-300 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            <span className="text-fkb-red">FKB</span> DEKORASYON
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed pr-4">
            Estetik, sağlam ve modern yaşam alanları inşa eden güvenilir çözüm ortağınız.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Hızlı Erişim</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#projeler" className="hover:text-fkb-red transition-colors">
                Projelerimiz
              </a>
            </li>
            <li>
              <a href="#galeri" className="hover:text-fkb-red transition-colors">
                Galeri
              </a>
            </li>
            <li>
              <a href="#iletisim" className="hover:text-fkb-red transition-colors">
                İletişim
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Çalışma Saatleri</h3>
          <p className="text-sm text-gray-400">
            Pazartesi - Cumartesi: 09:00 - 18:30
            <br />
            Pazar: Kapalı
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} FKB Dekorasyon Tadilat Mimarlık İnşaat. Tüm
        Hakları Saklıdır.
      </div>
    </footer>
  );
}
