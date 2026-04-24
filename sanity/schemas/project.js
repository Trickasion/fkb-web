/** FKB: önce/sonra + kategori (Sanity Studio) */
export default {
  name: "project",
  title: "FKB Projeleri",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Proje Adı",
      type: "string",
      description: "Örn: Urla Modern Villa Tadilatı",
    },
    {
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "İç Mimari", value: "ic-mimari" },
          { title: "Dış Cephe", value: "dis-cephe" },
          { title: "Anahtar Teslim", value: "anahtar-teslim" },
          { title: "Peyzaj", value: "peyzaj" },
        ],
      },
    },
    {
      name: "beforeImage",
      title: "Öncesi (Before) Fotoğrafı",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "afterImage",
      title: "Sonrası (After) Fotoğrafı",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "description",
      title: "Proje Detayları",
      type: "text",
    },
  ],
};
