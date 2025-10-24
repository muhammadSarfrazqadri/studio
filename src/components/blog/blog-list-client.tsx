"use client";

import { useState, useMemo } from 'react';
import { type Post } from '@/lib/blog-data';
import { BlogPostCard } from '@/components/blog/blog-post-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, BookOpen, ScrollText, Landmark } from 'lucide-react';

const categories = [
  { name: 'Quran', icon: BookOpen },
  { name: 'Hadith', icon: ScrollText },
  { name: 'Islamic History', icon: Landmark },
] as const;

type CategoryName = typeof categories[number]['name'];

interface BlogListClientProps {
  posts: Post[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryName | 'All'>('All');

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch = searchTerm === '' ||
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [posts, searchTerm, activeCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search articles..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search articles"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={activeCategory === 'All' ? 'default' : 'secondary'}
            onClick={() => setActiveCategory('All')}
          >
            All
          </Button>
          {categories.map(category => (
            <Button
              key={category.name}
              variant={activeCategory === category.name ? 'default' : 'secondary'}
              onClick={() => setActiveCategory(category.name)}
            >
              <category.icon className="mr-2 h-4 w-4" />
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <BlogPostCard
              key={post.id}
              post={post}
              className="animate-in fade-in-0 slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'backwards' }}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-card p-12 text-center">
          <h3 className="text-xl font-semibold">No Articles Found</h3>
          <p className="mt-2 text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
