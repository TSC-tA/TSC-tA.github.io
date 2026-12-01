import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubPage from "@/components/SubPage";
import { ProjectCard } from "@/components/Garage";
import { projects, categoryInfo, categoryBySlug, activeCategories } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCategories().map((c) => ({ cat: categoryInfo[c].slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params;
  const c = categoryBySlug(cat);
  if (!c) return {};
  return { title: categoryInfo[c].title, description: categoryInfo[c].description, alternates: { canonical: `/projects/category/${cat}/` } };
}

export default async function Page({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const c = categoryBySlug(cat);
  if (!c) notFound();
  const list = projects.filter((p) => p.category === c);
  return (
    <SubPage code="01" eyebrow="Projects" title={<>{categoryInfo[c].title}</>} intro={categoryInfo[c].description} back={{ href: "/projects", label: "All categories" }}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </SubPage>
  );
}
