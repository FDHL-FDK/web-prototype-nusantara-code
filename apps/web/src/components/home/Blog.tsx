import { site } from "@ncode/content";
import { ArrowIcon, Eyebrow, IconSlot, SectionTitle, cx } from "@ncode/ui";
import { Link } from "react-router-dom";

export function Blog() {
  return (
    <section className="blog" id="blog" aria-labelledby="blog-title">
      <Eyebrow>{site.blog.eyebrow}</Eyebrow>
      <SectionTitle id="blog-title">{site.blog.title}</SectionTitle>

      <div className="blog__grid">
        {site.blog.posts.map((post) => (
          <article
            className={cx("post", post.featured && "post--featured")}
            key={post.slug}
          >
            <div className="post__top">
              <p className="eyebrow">{post.eyebrow}</p>
              <span className="post__meta">{post.readTime}</span>
            </div>
            <h3 className="post__title">{post.title}</h3>
            <p className="post__desc">{post.description}</p>
            <Link className="post__link" to={`/blog/${post.slug}`}>
              <span>{post.linkLabel}</span>
              <IconSlot className="post__link-icon">
                <ArrowIcon />
              </IconSlot>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
