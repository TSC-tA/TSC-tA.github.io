export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div className="card p-10">
        <h1 className="font-pixel text-6xl font-bold">404</h1>
        <p className="mt-3 text-sm">This page doesn&apos;t exist.</p>
        <a href="/" className="btn mt-6">Back home</a>
      </div>
    </main>
  );
}
