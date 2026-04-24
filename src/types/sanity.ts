export type SanityProject = {
  _id: string;
  title: string | null;
  category: string | null;
  description: string | null;
  afterUrl: string | null;
  beforeUrl: string | null;
};

/** GROQ ile gelen ham proje (görsel referansları) */
export type SanityProjectCard = {
  _id: string;
  title: string | null;
  category: string | null;
  description: string | null;
  beforeImage?: unknown;
  afterImage?: unknown;
};
