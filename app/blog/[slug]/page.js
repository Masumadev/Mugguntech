import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import blogData from "../../db/blog";
import { PostCard, PostMeta } from "../post-card";
import blogStyles from "../blog.module.css";
import ShareArticle from "./share-article";
import styles from "./article.module.css";

const posts = [...blogData].reverse();
const categories = [...new Set(blogData.map(({ tag }) => tag))];

function categoryLink(category) {
  return `/blog?category=${encodeURIComponent(category)}`;
}

function excerpt(content) {
  const paragraph = content.match(/<p>([\s\S]*?)<\/p>/i)?.[1] ?? "";
  return paragraph.replace(/<[^>]+>/g, "")
    .replace(/&(?:amp|rsquo|lsquo|rdquo|ldquo|mdash|ndash|nbsp);/g, (entity) => ({
      "&amp;": "&", "&rsquo;": "’", "&lsquo;": "‘", "&rdquo;": "”", "&ldquo;": "“",
      "&mdash;": "—", "&ndash;": "–", "&nbsp;": " ",
    }[entity])).trim();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogData.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return {
    title: `${post.title} | Muggun Technologies`,
    description: post.summary || excerpt(post.content),
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetails({ params }) {
  const { slug } = await params;
  const post = blogData.find((entry) => entry.slug === slug);
  if (!post) notFound();
  const coverImage = post.coverImage || post.image;

  const recentPosts = posts.filter((entry) => entry.slug !== slug);
  const relatedPosts = [
    ...recentPosts.filter(({ tag }) => tag === post.tag),
    ...recentPosts.filter(({ tag }) => tag !== post.tag),
  ].slice(0, 3);

  return (
    <main className={`${blogStyles.page} ${styles.page}`}>
      <header className={styles.banner}>
        <Image src={coverImage} alt="" fill sizes="100vw" />
        <div className={blogStyles.container}>
          <p className={styles.bannerTitle}>Blog Details</p>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/blog">Blogs</Link>
            <Link href={categoryLink(post.tag)}>{post.tag}</Link>
            <span className={styles.current} aria-current="page">{post.title}</span>
          </nav>
        </div>
      </header>

      <div className={`${blogStyles.container} ${styles.layout}`}>
        <article className={styles.article}>
          <header className={styles.heading}>
            <Link className={styles.badge} href={categoryLink(post.tag)}>{post.tag}</Link>
            <h1>{post.title}</h1>
            {post.summary && <p className={styles.summary}>{post.summary}</p>}
            <PostMeta post={post} showAuthor />
          </header>
          <div className={styles.cover}>
            <Image src={coverImage} alt="" fill sizes="(max-width: 800px) 100vw, 65vw" priority />
          </div>
          <div className={styles.prose} dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className={styles.articleFooter}>
            <div><strong>Tags</strong><Link href={categoryLink(post.tag)}>{post.tag}</Link></div>
            <ShareArticle />
          </div>
        </article>

        <aside className={styles.sidebar} aria-label="Explore more articles">
          <div className={blogStyles.filterPanel}>
            <form action="/blog" role="search" className={blogStyles.search}>
              <label htmlFor="article-search">Search Articles</label>
              <div>
                <input id="article-search" name="q" type="search" placeholder="Search blog articles..." />
                <button type="submit" aria-label="Search articles">
                  <span className={blogStyles.searchIcon} aria-hidden="true" />
                </button>
              </div>
            </form>
            <nav className={`${blogStyles.categories} ${styles.categories}`} aria-label="Blog categories">
              <h2>Categories</h2>
              <Link href="/blog"><span aria-hidden="true">▧</span> All Articles <small>({posts.length})</small></Link>
              {categories.map((category) => (
                <Link key={category} href={categoryLink(category)} data-current={category === post.tag}>
                  <span aria-hidden="true">▧</span> {category}
                  <small>({posts.filter(({ tag }) => tag === category).length})</small>
                </Link>
              ))}
            </nav>
          </div>

          <section className={styles.recent}>
            <h2>Recent Posts</h2>
            {recentPosts.slice(0, 3).map((entry) => (
              <Link key={entry.slug} href={`/blog/${entry.slug}`}>
                <div className={styles.thumbnail}>
                  <Image src={entry.image} alt="" fill sizes="90px" />
                </div>
                <div><h3>{entry.title}</h3><p>{entry.date}</p></div>
              </Link>
            ))}
          </section>

          <section className={blogStyles.subscribe}>
            <h2>Have a Project in Mind?</h2>
            <p>Let’s build a custom solution that works for your business.</p>
            <Link href="/contact#ContactID">Get a Free Consultation <span aria-hidden="true">→</span></Link>
          </section>
        </aside>

        <section className={styles.related} aria-labelledby="related-articles">
          <h2 id="related-articles">Related Articles</h2>
          <div className={blogStyles.grid}>
            {relatedPosts.map((entry) => <PostCard key={entry.slug} post={entry} heading="h3" />)}
          </div>
        </section>
      </div>
    </main>
  );
}
