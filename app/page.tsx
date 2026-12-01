import Hero from "@/components/Hero";
import { ProjectCategoryTiles, ProfileTiles } from "@/components/Tiles";
import { activeCategories } from "@/content/projects";

export default function Home() {
  const n = activeCategories().length;
  return (
    <>
      <Hero />

      <section className="border-t border-ink/10 bg-carbon-950 py-16 md:py-20">
        <div className="container-x">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-badge text-2xl uppercase sm:text-3xl">Projects</h2>
            <span className="label">Choose a category</span>
          </div>
          <ProjectCategoryTiles />

          <div className="mb-8 mt-16 flex items-end justify-between gap-4">
            <h2 className="font-badge text-2xl uppercase sm:text-3xl">Profile</h2>
            <span className="label">Get to know me</span>
          </div>
          <ProfileTiles startCode={n + 1} />
        </div>
      </section>
    </>
  );
}
