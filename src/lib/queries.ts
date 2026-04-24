/** GROQ: sunucu tarafı (öne çıkan sürgü için düz URL) */
export const projectsQuery = `*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  category,
  description,
  "afterUrl": afterImage.asset->url,
  "beforeUrl": beforeImage.asset->url
}`;

/** GROQ: istemci galeri — urlFor için tam görsel referansları */
export const projectsGalleryQuery = `*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  category,
  description,
  beforeImage,
  afterImage
}`;
