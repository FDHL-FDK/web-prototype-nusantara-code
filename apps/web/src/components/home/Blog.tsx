import { site } from "@ncode/content";
import { Eyebrow, SectionTitle } from "@ncode/ui";

export function Blog() {
  return (
    <section className="blog" id="blog" aria-labelledby="blog-title">
      <Eyebrow>{site.blog.eyebrow}</Eyebrow>
      <SectionTitle id="blog-title">{site.blog.title}</SectionTitle>

      <div className="blog__grid">
        {site.blog.posts.map((post) => (
          <article className="post" key={post.title}>
            <p className="eyebrow">{post.eyebrow}</p>
            <h3 className="post__title">{post.title}</h3>
            <p className="post__desc">{post.description}</p>
            <a className="post__link" href={post.href}>
              {post.linkLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
