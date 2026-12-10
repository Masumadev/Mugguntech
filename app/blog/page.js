import BlogListing from "./blog-listing";

export default async function BlogPage({ searchParams }) {
  const { category, q } = await searchParams;
  const initialCategory = typeof category === "string" ? category : "";
  const initialQuery = typeof q === "string" ? q : "";

  return (
    <BlogListing
      key={JSON.stringify([initialCategory, initialQuery])}
      initialCategory={initialCategory}
      initialQuery={initialQuery}
    />
  );
}
