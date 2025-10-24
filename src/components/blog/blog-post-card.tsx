import Link from 'next/link';
import Image from 'next/image';
import { type Post } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface BlogPostCardProps extends React.HTMLAttributes<HTMLDivElement> {
  post: Post;
}

export function BlogPostCard({ post, className, ...props }: BlogPostCardProps) {
  const image = PlaceHolderImages.find(img => img.id === post.imageId);
  const formattedDate = format(new Date(post.date), 'MMMM d, yyyy');

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <Card className={cn("flex h-full flex-col overflow-hidden transition-all group-hover:shadow-md group-hover:-translate-y-1", className)} {...props}>
        <CardHeader className="p-0">
          <div className="relative aspect-video w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6">
          <Badge variant="secondary" className="mb-2">{post.category}</Badge>
          <CardTitle className="font-headline text-xl leading-snug group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 text-xs text-muted-foreground">
          <span>By {post.author} on {formattedDate}</span>
        </CardFooter>
      </Card>
    </Link>
  );
}
