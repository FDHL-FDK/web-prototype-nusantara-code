import { articles, findArticle } from "@ncode/content";
import { Link, useParams } from "react-router-dom";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { usePageMeta } from "../hooks/usePageMeta";
import { NotFoundPage } from "./NotFoundPage";

export function BlogPage() {
  const { slug } = useParams();
  const article = findArticle(slug);

  usePageMeta(
    article
      ? `${article.title} | Nusantara Code`
      : "Catatan tidak ditemukan | Nusantara Code",
    article?.description
  );

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <div className="blog-page">
      <main>
        <section className="rm-hero" aria-labelledby="blog-article-title">
          <div className="rm-hero__bg" aria-hidden="true" />

          <SiteHeader variant="blog" />

          <h1 className="rm-hero__title" id="blog-article-title">
            {article.title}
          </h1>
          <p className="rm-hero__sub">{article.description}</p>
        </section>

        <article className="article-body">
          <div className="article-meta">
            <span>{article.eyebrow}</span>
            <span>{article.readTime}</span>
          </div>

          {article.sections.map((section) => (
            <section className="article-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>

        <nav className="article-nav" aria-label="Catatan komunitas lainnya">
          {articles.map((item) => (
            <Link
              key={item.slug}
              to={`/blog/${item.slug}`}
              aria-current={item.slug === article.slug ? "page" : undefined}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </main>

      <SiteFooter variant="roadmap" />
    </div>
  );
}
