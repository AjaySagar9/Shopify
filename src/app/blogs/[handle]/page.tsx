import BlogArchive from '@/components/BlogArchive';

export default async function BlogCategoryPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  return <BlogArchive handle={handle} />;
}
