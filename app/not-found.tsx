import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center pt-16">
      <div className="container-x text-center">
        <p className="label mb-4">Error 404 · Off track</p>
        <h1 className="font-display text-6xl font-extrabold uppercase sm:text-8xl">Into the gravel</h1>
        <p className="mx-auto mt-4 max-w-md text-silver-300">This page doesn&apos;t exist. Let&apos;s get you back on the racing line.</p>
        <Link href="/" className="btn-primary mt-8">Return to the grid</Link>
      </div>
    </section>
  );
}
