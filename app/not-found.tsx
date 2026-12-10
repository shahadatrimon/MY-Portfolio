import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>That page<br /><span className="gradient-text">isn&apos;t here.</span></h1>
      <p>The page may have moved or the link may be incorrect.</p>
      <Link href="/" className="button button-primary"><ArrowLeft size={16} /> Back home</Link>
    </section>
  );
}
