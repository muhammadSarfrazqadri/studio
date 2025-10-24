import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { posts, type Post } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

// Generate static paths for all posts
export async function generateStaticParams() {
  return posts.map(post => ({
    slug: post.slug,
  }));
}

// Function to get post data by slug
async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts.find(p => p.slug === slug);
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return {};
  }
  return {
    title: `${post.title} | Ummah Insights`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === post.imageId);
  const formattedDate = format(new Date(post.date), 'MMMM d, yyyy');

  return (
    <article className="animate-in fade-in-0 duration-500">
      <header className="relative h-64 w-full md:h-96">
        {image && (
          <Image
            src={image.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            priority
            data-ai-hint={image.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
      </header>

      <div className="container mx-auto -mt-16 max-w-4xl px-4 pb-16 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-lg bg-card p-6 shadow-lg sm:p-8">
          <div className="mb-6">
            <Button asChild variant="ghost" size="sm" className="-ml-3">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to all posts
              </Link>
            </Button>
          </div>

          <Badge variant="secondary" className="mb-4">
            {post.category}
          </Badge>

          <h1 className="font-headline text-3xl font-bold leading-tight text-primary md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.date}>{formattedDate}</time>
            </div>
          </div>
        </div>

        <div className="prose prose-lg dark:prose-invert mt-8 max-w-none rounded-lg bg-card p-6 sm:p-8">
          {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-foreground/90 leading-relaxed mb-4 last:mb-0">
                {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
