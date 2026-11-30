import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { useTheme } from "../hooks/useTheme";

export function NotFoundPage() {
  usePageMeta("Halaman tidak ditemukan | Nusantara Code");
  useTheme();

  return (
    <main className="not-found">
      <p className="eyebrow">Halaman tidak ditemukan</p>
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
