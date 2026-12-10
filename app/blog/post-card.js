import Image from 'next/image';
import Link from 'next/link';
import styles from './blog.module.css';

export function PostMeta({ post, showAuthor = false }) {
  const wordCount = post.content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return (
    <p className={styles.meta}>
      <span><span aria-hidden="true">▦</span> {post.date}</span>
      {showAuthor && <span>{post.author}</span>}
      <span><span aria-hidden="true">◷</span> {Math.max(1, Math.ceil(wordCount / 200))} min read</span>
    </p>
  );
}

export function PostCard({ post, heading: Heading = "h2" }) {
  return (
    <article className={styles.card}>
      <Link href={`/blog/${post.slug}`}>
        <div className={styles.cardImage}>
          <Image src={post.image} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 1040px) 50vw, 25vw" />
          <span className={styles.tag}>{post.tag}</span>
        </div>
        <div className={styles.cardCopy}>
          <PostMeta post={post} />
          <Heading>{post.title}</Heading>
          <span className={styles.read}>Read More <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </article>
  );
}
