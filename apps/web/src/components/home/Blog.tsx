import { site } from "@ncode/content";
import { Link } from "react-router-dom";

export function Blog() {
  const { posts } = site.blog;
  const featuredPost = posts.find((post) => post.featured) ?? posts[0];
  const secondaryPosts = featuredPost
    ? posts.filter((post) => post.slug !== featuredPost.slug)
    : [];

  if (!featuredPost) {
    return null;
  }

  return (
    <section
      className="blog"
      id="blog"
      aria-labelledby="blog-title"
      data-reveal="blog"
    >
      <div className="blog__head">
        <h2 className="section__title" id="blog-title">
          {site.blog.title}
        </h2>
        <p className="blog__desc">{site.blog.description}</p>
      </div>

      <div className="blog__layout">
        <article className="post-featured">
          <p className="post-featured__meta">
            <span className="post-featured__label">Panduan utama</span>
            <span aria-hidden="true">·</span>
            <span className="post-featured__time">{featuredPost.readTime}</span>
          </p>

          <h3 className="post-featured__title">{featuredPost.title}</h3>
          <p className="post-featured__desc">{featuredPost.description}</p>

          <Link className="post-featured__cta" to={`/blog/${featuredPost.slug}`}>
            {featuredPost.linkLabel}
          </Link>
        </article>

        <ul className="post-list">
          {secondaryPosts.map((post) => (
            <li className="post-item" key={post.slug}>
              <div className="post-item__meta">
                <span>{post.eyebrow}</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="post-item__title">{post.title}</h3>
              <p className="post-item__desc">{post.description}</p>
              <Link className="post-item__link" to={`/blog/${post.slug}`}>
                {post.linkLabel}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
