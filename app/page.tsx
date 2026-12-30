import { HomeHero } from "@/components/home/hero";
import { SelectedProjects } from "@/components/home/selected-projects";
import { HomeFeatured } from "@/components/home/featured";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <SelectedProjects />
      <HomeFeatured />
    </>
  );
}
