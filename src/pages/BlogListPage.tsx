import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import PageFrame from "../components/PageFrame";

const YOUTUBE_URL = "https://www.youtube.com";

export default function BlogListPage() {
  return (
    <PageFrame>
      <div className="page">
        <main className="container section">
          <div className="pageTop">
            <div>
              <h1 className="pageTitle">БЛОГ</h1>
              <p className="pageLead">
                Короткі статті, відео та корисні розбори.
              </p>
            </div>

            <div className="pageTop__actions">
              <a
                className="btn btn--soft"
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Відкрити YouTube канал"
              >
                YouTube ↗
              </a>
            </div>
          </div>

          <div className="blogGrid">
            {blogPosts.map((p) => (
              <article key={p.slug} className="blogCard">
                <div className="blogMedia">
                  {p.cover ? (
                    <img src={p.cover} alt={p.title} />
                  ) : (
                    <div className="blogMedia__placeholder">Фото</div>
                  )}
                </div>

                <div>
                  <h2 className="blogTitle">{p.title}</h2>
                  <p className="blogExcerpt">{p.excerpt}</p>

                  <Link to={`/blog/${p.slug}`} className="blogMore">
                    Детальніше <span className="blogMore__box">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </PageFrame>
  );
}