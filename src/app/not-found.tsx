import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <main className="section">
      <div className="container-narrow text-center">
        <h1 className="heading-lg">404</h1>
        <p className="mt-4 text-text-secondary">This page could not be found.</p>
        <Link href="/" className="btn-primary mt-8">
          ← Home
        </Link>
      </div>
    </main>
  );
}