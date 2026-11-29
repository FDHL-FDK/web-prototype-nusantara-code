import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Halaman tidak ditemukan — Nusantara Code");

  return (
    <main className="not-found">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1 className="not-found__title">Halaman ini belum ada di roadmap.</h1>
      <p className="not-found__desc">
        Cek kembali alamatnya, atau kembali ke beranda untuk memilih jalur belajar.
      </p>
      <Link className="not-found__cta" to="/">
        Kembali ke beranda
      </Link>
    </main>
  );
}
