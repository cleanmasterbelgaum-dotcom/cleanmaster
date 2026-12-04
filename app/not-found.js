import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="h2">Page not found</h1>
        <p className="lead">The page you are looking for does not exist.</p>
        <Link href="/" className="btn-primary mt-6">Back to home</Link>
      </div>
    </section>
  );
}
