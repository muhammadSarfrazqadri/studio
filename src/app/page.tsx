import { posts as allPosts, type Post } from '@/lib/blog-data';
import BlogListClient from '@/components/blog/blog-list-client';

export default function Home() {
  const posts: Post[] = allPosts;

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
          The Ummah Insights Blog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground md:text-xl">
          A collection of articles on Quran, Hadith, and Islamic History.
        </p>
      </header>
      <BlogListClient posts={posts} />
    </div>
  );
}
