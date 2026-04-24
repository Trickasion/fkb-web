import type { SanityProject, SanityProjectCard } from "@/types/sanity";
import { client, isSanityConfigured } from "@/lib/sanity.server";
import { projectsGalleryQuery, projectsQuery } from "@/lib/queries";
import HomePageClient from "@/components/HomePageClient";

export const revalidate = 60;

export default async function HomePage() {
  let projects: SanityProject[] = [];
  let galleryProjects: SanityProjectCard[] = [];
  if (isSanityConfigured && client) {
    try {
      [projects, galleryProjects] = await Promise.all([
        client.fetch<SanityProject[]>(projectsQuery),
        client.fetch<SanityProjectCard[]>(projectsGalleryQuery),
      ]);
    } catch {
      projects = [];
      galleryProjects = [];
    }
  }

  return <HomePageClient projects={projects} galleryProjects={galleryProjects} />;
}
