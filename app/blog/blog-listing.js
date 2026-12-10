"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import blogData from "../db/blog";
import styles from "./blog.module.css";
import { PostCard, PostMeta } from "./post-card";

const posts = [...blogData].reverse();
const categories = [...new Set(blogData.map(({ tag }) => tag))];
const topics = [
  { label: "Industry Insights", icon: "↗", tags: ["Software Companies", "Software Development"] },
  { label: "Tech Guides", icon: "▱", tags: ["Tech Stacks", "Frontend", "Mobile App"] },
  { label: "Best Practices", icon: "✧", tags: ["Reliability", "Software Development"] },
  { label: "Product Updates", icon: "‹/›", tags: ["Digital Product", "Product Development"] },
];
const postsPerPage = 6;

export default function BlogListing({ initialCategory, initialQuery }) {
  const [filter, setFilter] = useState(() => categories.includes(initialCategory) ? { label: initialCategory, tags: [initialCategory] } : null);
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const term = query.trim().toLowerCase();
  const matchingPosts = posts.filter((post) => (
    (!filter || filter.tags.includes(post.tag)) &&
    (!term || `${post.title} ${post.tag} ${post.content.replace(/<[^>]+>/g, " ")}`.toLowerCase().includes(term))
  ));
  const featured = !filter && !term && page === 1 ? posts[0] : null;
  const results = !filter && !term ? matchingPosts.slice(1) : matchingPosts;
  const pageCount = Math.ceil(results.length / postsPerPage);
  const visiblePosts = results.slice((page - 1) * postsPerPage, page * postsPerPage);

  function selectFilter(nextFilter) {
    setFilter(nextFilter);
    setPage(1);
  }

  function changePage(nextPage) {
    setPage(nextPage);
    document.getElementById("blog-results")?.focus({ preventScroll: true });
    document.getElementById("blog-results")?.scrollIntoView({ block: "start" });
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroVisual}>
          <Image src="/blog-hero-workspace.webp" alt="" fill sizes="(max-width: 700px) 100vw, 55vw" priority />
        </div>
        <div className={styles.heroCut} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Our Blog</p>
            <h1>Insights, Ideas &amp; Updates from the World of <span>Technology</span></h1>
            <p>Explore expert articles, industry trends, practical guides, and updates from the Muggun Technologies team.</p>
          </div>
        </div>
      </section>

      <nav className={styles.topicBar} aria-label="Blog topics">
        <div className={styles.container}>
          {topics.map((topic) => (
            <button key={topic.label} type="button" aria-pressed={filter?.label === topic.label}
              onClick={() => selectFilter(filter?.label === topic.label ? null : topic)}>
              <span aria-hidden="true">{topic.icon}</span>{topic.label}
            </button>
          ))}
        </div>
      </nav>

      <div className={`${styles.container} ${styles.layout}`}>
        <aside className={styles.sidebar} aria-label="Article filters and newsletter">
          <div className={styles.filterPanel}>
            <form role="search" className={styles.search} onSubmit={(event) => {
              event.preventDefault();
              document.getElementById("blog-results")?.focus();
            }}>
              <label htmlFor="blog-search">Search Articles</label>
              <div>
                <input id="blog-search" type="search" placeholder="Search blog articles..." value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }} />
                <button type="submit" aria-label="Search articles"><span className={styles.searchIcon} aria-hidden="true" /></button>
              </div>
            </form>

            <div className={styles.categories}>
              <h2>Categories</h2>
              <button type="button" aria-pressed={!filter} onClick={() => selectFilter(null)}>
                <span aria-hidden="true">▧</span> All Articles <small>({posts.length})</small>
              </button>
              {categories.map((category) => (
                <button key={category} type="button" aria-pressed={filter?.label === category}
                  onClick={() => selectFilter({ label: category, tags: [category] })}>
                  <span aria-hidden="true">▧</span> {category}
                  <small>({posts.filter(({ tag }) => tag === category).length})</small>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.subscribe}>
            <span aria-hidden="true">▤</span>
            <h2>Get the Latest Tech Insights</h2>
            <p>Subscribe to our blog and never miss an update.</p>
            <a href="#newsletter-email">Subscribe Now <span aria-hidden="true">→</span></a>
          </div>
        </aside>

        <section id="blog-results" className={styles.results} aria-label="Blog articles" tabIndex={-1}>
          {featured && (
            <article className={styles.featured}>
              <Image src={featured.image} alt="" fill sizes="(max-width: 780px) 100vw, 72vw" priority />
              <div className={styles.featuredCopy}>
                <span className={styles.tag}>{featured.tag}</span>
                <h2>{featured.title}</h2>
                <p>Discover why startups and enterprises choose Indian software companies to build their products.</p>
                <PostMeta post={featured} />
                <Link href={`/blog/${featured.slug}`}>Read More <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          )}
          <p role="status" className={styles.status}>
            {term || filter ? `${matchingPosts.length} ${matchingPosts.length === 1 ? "article" : "articles"} found` : ""}
          </p>
          {visiblePosts.length ? (
            <div className={styles.grid}>
              {visiblePosts.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          ) : !featured && <p className={styles.empty}>No matching articles. Try a different search or category.</p>}

          {pageCount > 1 && (
            <nav className={styles.pagination} aria-label="Blog pagination">
              <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => changePage(page - 1)}>←</button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                <button key={number} type="button" aria-label={`Page ${number}`}
                  aria-current={number === page ? "page" : undefined} onClick={() => changePage(number)}>{number}</button>
              ))}
              <button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => changePage(page + 1)}>→</button>
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
